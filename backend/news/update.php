<?php
declare(strict_types=1);
/**
 * Brings official news and its photographs to the website. Run it every hour
 * from Plesk's Scheduled Tasks; see docs/deployment/NEWS.md.
 *
 * It reads the Division's news pages and, where a token is set, Facebook pages.
 * Visitors only ever receive files from this website, so nothing on a page
 * contacts Facebook. If a source fails, the news already published stays.
 */
const LARGE = 1920;
const SMALL = 900;
const DIVISION = 'https://heritage.pakistan.gov.pk';
const DIVISION_NAME = 'National Heritage & Culture Division';

ini_set('memory_limit', '512M');
set_time_limit(600);

function say(string $line): void { echo date('H:i:s ') . $line . PHP_EOL; }

/** Fetch over verified HTTPS from the sources named here and nowhere else. */
function fetch(string $url, int $limit, array $headers = []): string {
  global $graphHost;
  $host = strtolower((string) parse_url($url, PHP_URL_HOST));
  $known = $host === 'heritage.pakistan.gov.pk' || $host === $graphHost || preg_match('/\.(fbcdn\.net|fbsbx\.com)$/', $host);
  if (parse_url($url, PHP_URL_SCHEME) !== 'https' || !$known) throw new RuntimeException("Address not allowed: $host");
  $body = '';
  $curl = curl_init($url);
  curl_setopt_array($curl, [
    CURLOPT_HTTPHEADER => $headers,
    CURLOPT_USERAGENT => 'Library news updater',
    CURLOPT_CONNECTTIMEOUT => 15,
    CURLOPT_TIMEOUT => 60,
    CURLOPT_ENCODING => '',
    CURLOPT_WRITEFUNCTION => function ($_, string $part) use (&$body, $limit): int {
      $body .= $part;
      return strlen($body) > $limit ? 0 : strlen($part);
    },
  ]);
  // PHP on Windows has no certificate list of its own, so use the system's.
  if (PHP_OS_FAMILY === 'Windows' && !ini_get('curl.cainfo') && defined('CURLSSLOPT_NATIVE_CA'))
    curl_setopt($curl, CURLOPT_SSL_OPTIONS, CURLSSLOPT_NATIVE_CA);
  $ok = curl_exec($curl);
  $status = curl_getinfo($curl, CURLINFO_RESPONSE_CODE);
  $problem = curl_error($curl);
  if ($host === $graphHost && $status >= 400) $problem = json_decode($body, true)['error']['message'] ?? $problem;
  if (!$ok || $status !== 200) throw new RuntimeException("$host answered $status. $problem");
  return $body;
}

/** @return list<string> trimmed, non-empty paragraphs */
function paragraphs(string $text): array {
  $parts = preg_split('/\R+/u', $text) ?: [];
  return array_values(array_filter(array_map(fn($part) => trim((string) preg_replace('/[\s\x{00A0}]+/u', ' ', $part)), $parts), fn($part) => $part !== ''));
}
function page(string $html): DOMXPath {
  $document = new DOMDocument();
  libxml_use_internal_errors(true);
  $document->loadHTML('<?xml encoding="UTF-8">' . $html);
  libxml_clear_errors();
  return new DOMXPath($document);
}

/** The latest announcements on the Division's website. */
function divisionNews(): array {
  $front = page(fetch(DIVISION . '/', 3_000_000));
  $items = [];
  foreach ($front->query('//article[.//a[contains(@href, "/NewsDetail/")]]') as $article) {
    $path = $front->evaluate('string(.//a[contains(@href, "/NewsDetail/")]/@href)', $article);
    if (!preg_match('~^/NewsDetail/([A-Za-z0-9+=_-]+)$~', $path, $match)) continue;
    $date = preg_match('~\b(\d{1,2}/\d{1,2}/20\d\d)\b~', $article->textContent, $found) ? DateTimeImmutable::createFromFormat('!n/j/Y', $found[1]) : false;
    if (!$date) continue;
    $detail = page(fetch(DIVISION . $path, 3_000_000));
    $title = paragraphs(str_replace("\n", ' ', $detail->evaluate('string(//*[@id="ContentPlaceHolder1_lblHeading"])')));
    if (!$title) continue;
    $text = $title;
    foreach ($detail->query('//section[@id="about"]//big//p') as $paragraph)
      foreach (paragraphs(str_replace("\n", ' ', $paragraph->textContent)) as $line) if (!in_array($line, $text, true)) $text[] = $line;
    $photo = $detail->evaluate('string(//*[@id="ContentPlaceHolder1_ImgSlider"]/@src)');
    $items[] = [
      'id' => 'd-' . substr(sha1($match[1]), 0, 12), 'from' => 'division', 'name' => DIVISION_NAME,
      'url' => DIVISION . $path, 'date' => $date->format('Y-m-d'), 'text' => $text,
      'find' => fn() => str_starts_with($photo, '/SiteImage/') ? [DIVISION . implode('/', array_map('rawurlencode', explode('/', $photo)))] : [],
    ];
  }
  return $items;
}

/** The latest posts of a Facebook page, through Meta's official connection. */
function facebookNews(array $source, string $graph): array {
  $ask = function (string $path, array $query) use ($graph, $source): array {
    $reply = fetch("$graph/$path?" . http_build_query($query), 5_000_000, ['Authorization: Bearer ' . $source['token']]);
    return json_decode($reply, true, 512, JSON_THROW_ON_ERROR);
  };
  $media = 'media_type,type,media,target';
  $posts = $ask(rawurlencode($source['page']) . '/posts', ['limit' => 25, 'fields' => "id,message,created_time,permalink_url,attachments{{$media},subattachments.limit(20){{$media}}}"]);
  $items = [];
  foreach ($posts['data'] ?? [] as $post) {
    $text = paragraphs($post['message'] ?? '');
    if (!$text) continue;
    $items[] = [
      'id' => 'f-' . substr(sha1($post['id']), 0, 12), 'from' => 'facebook', 'name' => $source['name'],
      'url' => $post['permalink_url'],
      'date' => (new DateTimeImmutable($post['created_time']))->setTimezone(new DateTimeZone('Asia/Karachi'))->format('Y-m-d'),
      'text' => $text,
      'find' => function () use ($post, $ask): array {
        $found = [];
        foreach ($post['attachments']['data'] ?? [] as $attachment)
          foreach ($attachment['subattachments']['data'] ?? [$attachment] as $part) {
            $address = $part['media']['image']['src'] ?? null;
            // A post carries small copies; the photograph itself lists its full size.
            if (($part['media_type'] ?? $part['type'] ?? '') === 'photo' && isset($part['target']['id'])) {
              $sizes = $ask(rawurlencode($part['target']['id']), ['fields' => 'images'])['images'] ?? [];
              usort($sizes, fn($a, $b) => $b['width'] <=> $a['width']);
              $address = $sizes[0]['source'] ?? $address;
            }
            if ($address) $found[] = $address;
          }
        return array_slice($found, 0, 20);
      },
    ];
  }
  return $items;
}

/** Save a photograph as two WebP files, never larger than the original. */
function savePhoto(string $address, string $folder): array {
  $bytes = fetch($address, 25_000_000);
  $size = getimagesizefromstring($bytes);
  if (!$size || !in_array($size[2], [IMAGETYPE_JPEG, IMAGETYPE_PNG, IMAGETYPE_WEBP], true) || $size[0] * $size[1] > 40_000_000)
    throw new RuntimeException('Not a usable photograph.');
  $image = imagecreatefromstring($bytes);
  if (!$image) throw new RuntimeException('The photograph could not be read.');
  if ($size[2] === IMAGETYPE_JPEG && function_exists('exif_read_data')) {
    $turn = [3 => 180, 6 => -90, 8 => 90][@exif_read_data('data://image/jpeg;base64,' . base64_encode($bytes))['Orientation'] ?? 1] ?? 0;
    if ($turn) $image = imagerotate($image, $turn, 0);
  }
  imagepalettetotruecolor($image);
  $name = substr(sha1($bytes), 0, 16);
  $photo = [];
  foreach (['src' => LARGE, 'thumb' => SMALL] as $key => $longest) {
    $scale = min(1, $longest / max(imagesx($image), imagesy($image)));
    $copy = $scale < 1 ? imagescale($image, (int) round(imagesx($image) * $scale), (int) round(imagesy($image) * $scale), IMG_BICUBIC) : $image;
    if (!imagewebp($copy, "$folder/$name-$longest.webp", 84)) throw new RuntimeException("Cannot write in $folder");
    $photo[$key] = "media/news/$name-$longest.webp";
    if ($key === 'src') $photo += ['width' => imagesx($copy), 'height' => imagesy($copy)];
  }
  return $photo;
}

/** Replace a file in one step, so a visitor never receives half of it. */
function put(string $path, array $value): void {
  $json = json_encode($value, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE | JSON_THROW_ON_ERROR);
  if (file_put_contents("$path.new", $json) === false || !rename("$path.new", $path)) throw new RuntimeException("Cannot write $path");
}

$config = require getenv('NLP_NEWS_CONFIG') ?: __DIR__ . '/config.php';
$graph = rtrim($config['graph'], '/');
$graphHost = strtolower((string) parse_url($graph, PHP_URL_HOST));
$store = dirname(getenv('NLP_NEWS_CONFIG') ?: __DIR__ . '/config.php') . '/archive.json';
$folder = $config['website'] . '/media/news';
if (!is_dir($config['website'])) { say("Website folder not found: {$config['website']}"); exit(1); }
if (!is_dir($folder) && !mkdir($folder, 0755, true)) { say("Cannot create $folder"); exit(1); }
$lock = fopen("$store.lock", 'c');
if (!$lock || !flock($lock, LOCK_EX | LOCK_NB)) { say('Another update is running.'); exit(1); }

$archive = is_file($store) ? json_decode((string) file_get_contents($store), true) ?? [] : [];
$sources = $config['division'] ? [[DIVISION_NAME . ' website', 'division', fn() => divisionNews()]] : [];
foreach ($config['facebook'] as $source) {
  if ($source['token'] === '') { say("Facebook, {$source['name']}: no token yet, skipped."); continue; }
  $sources[] = ["Facebook, {$source['name']}", 'facebook', fn() => facebookNews($source, $graph)];
}
$failed = false;
foreach ($sources as [$label, $from, $read]) {
  try {
    $items = $read();
    if (!$items) throw new RuntimeException('No news found. The source may have changed.');
    $added = 0;
    foreach ($items as $item) {
      $find = $item['find'];
      unset($item['find']);
      $known = $archive[$item['id']] ?? null;
      $item['photos'] = $known['photos'] ?? [];
      $item['complete'] = $known['complete'] ?? false;
      if (!$item['complete']) {
        $item['photos'] = [];
        try {
          $item['complete'] = true;
          foreach ($find() as $address) {
            // One bad photograph must not hide the others; it is tried again next time.
            try { $item['photos'][] = savePhoto($address, $folder); }
            catch (Throwable $error) { $item['complete'] = false; say("  Photograph skipped: {$error->getMessage()}"); }
          }
        } catch (Throwable $error) { $item['complete'] = false; say("  Photographs skipped: {$error->getMessage()}"); }
      }
      $added += $known ? 0 : 1;
      $archive[$item['id']] = $item;
    }
    // Something that left its source while newer than what remains was withdrawn.
    $present = array_column($items, 'id');
    $oldest = min(array_column($items, 'date'));
    $name = $items[0]['name'];
    $archive = array_filter($archive, fn($item) => $item['from'] !== $from || $item['name'] !== $name || $item['date'] <= $oldest || in_array($item['id'], $present, true));
    say("$label: " . count($items) . " read, $added new.");
  } catch (Throwable $error) {
    $failed = true;
    say("$label: FAILED. {$error->getMessage()}");
  }
}

uasort($archive, fn($a, $b) => $b['date'] <=> $a['date']);
$archive = array_slice($archive, 0, $config['keep'], true);
put($store, $archive);
$shown = array_values(array_filter($archive, fn($item) => !in_array($item['url'], $config['hide'], true)));
put("$folder/feed.json", ['items' => array_map(function ($item) { unset($item['complete']); return $item; }, $shown)]);

// Remove photographs that no story uses. Only this script's own file names match.
$used = [];
foreach ($shown as $item) foreach ($item['photos'] as $photo) array_push($used, basename($photo['src']), basename($photo['thumb']));
foreach (glob("$folder/*.webp") ?: [] as $file)
  if (preg_match('/^[0-9a-f]{16}-(' . LARGE . '|' . SMALL . ')\.webp$/', basename($file)) && !in_array(basename($file), $used, true)) unlink($file);
say(count($shown) . ' stories published.');
exit($failed ? 1 : 0);
