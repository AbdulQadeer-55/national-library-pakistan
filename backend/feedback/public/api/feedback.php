<?php
declare(strict_types=1);
use PHPMailer\PHPMailer\PHPMailer;
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
function reply(int $code, array $body): never { http_response_code($code); echo json_encode($body, JSON_INVALID_UTF8_SUBSTITUTE); exit; }
function fail(int $code, string $msg): never { reply($code,['ok'=>false,'message'=>$msg]); }
$method=$_SERVER['REQUEST_METHOD']??'';
if (!in_array($method,['GET','POST'],true)) { header('Allow: GET, POST'); fail(405,'Method not allowed.'); }
$secure=isset($_SERVER['HTTPS']) && strtolower((string)$_SERVER['HTTPS'])!=='off';
ini_set('session.use_strict_mode','1');
session_name('NLPFEEDBACK');
session_set_cookie_params(['lifetime'=>0,'path'=>'/api/','secure'=>$secure,'httponly'=>true,'samesite'=>'Strict']);
if (!session_start()) fail(503,'Feedback is temporarily unavailable.');
if ($method==='GET') { $_SESSION['csrf'] ??= bin2hex(random_bytes(32)); reply(200,['csrf'=>$_SESSION['csrf']]); }
if (!str_starts_with(strtolower($_SERVER['CONTENT_TYPE']??''),'application/json')) fail(415,'Expected JSON.');
if ((int)($_SERVER['CONTENT_LENGTH']??0)>16000) fail(413,'Message too large.');
$raw=file_get_contents('php://input',false,null,0,16001);
if ($raw===false || strlen($raw)>16000) fail(413,'Message too large.');
$data=json_decode($raw,true);
if (!is_array($data)) fail(400,'Invalid request.');
if (!is_string($data['csrf']??null)||!isset($_SESSION['csrf'])||!hash_equals($_SESSION['csrf'],$data['csrf'])) fail(403,'Please reload and try again.');
if (($data['website']??'')!=='' || ($data['consent']??'')!=='yes') fail(400,'Please check the form.');
$fields=['name'=>[2,100],'email'=>[3,254],'category'=>[3,100],'subject'=>[3,150],'message'=>[10,3000]];
foreach($fields as $key=>[$min,$max]) { $val=$data[$key]??null; if(!is_string($val)||!preg_match('//u',$val)) fail(400,'Invalid form field.'); $val=trim($val); $n=preg_match_all('/./us',$val); if($n<$min||$n>$max||preg_match('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/',$val)) fail(400,'Check the required fields and length limits.'); if($key!=='message'&&preg_match('/[\r\n]/',$val)) fail(400,'Invalid form field.'); $data[$key]=$val; }
if (!filter_var($data['email'],FILTER_VALIDATE_EMAIL)) fail(400,'Enter a valid email address.');
// Keep in step with frontend/src/data/feedback.ts. The longer reader services name is what older cached pages send.
$categories=['General enquiry','Suggestion','Complaint','Accessibility issue','Technical issue','Reader services','Membership or reader services','ISBN or legal deposit','Membership application'];
if(!in_array($data['category'],$categories,true)) fail(400,'Choose a valid category.');
if(time()-(int)($_SESSION['last_attempt']??0)<30) fail(429,'Please wait before trying again.');
$_SESSION['last_attempt']=time();
session_write_close();
$configPath=getenv('NLP_FEEDBACK_CONFIG');
// By default, private config lives in a sibling directory of httpdocs, not inside it.
if (!$configPath) $configPath=dirname(__DIR__,2).DIRECTORY_SEPARATOR.'nlp-feedback-private'.DIRECTORY_SEPARATOR.'config.php';
if (!is_file($configPath)) fail(503,'Online feedback is not enabled. Please email apstodg@nlp.gov.pk.');
$cfg=require $configPath;
$private=dirname($configPath);
if(!is_array($cfg)||!is_file($private.'/vendor/autoload.php')||empty($cfg['host'])||empty($cfg['username'])||empty($cfg['password'])||!filter_var($cfg['from']??'',FILTER_VALIDATE_EMAIL)||!in_array($cfg['encryption']??'',['tls','ssl'],true)) fail(503,'Online feedback is not enabled. Please email apstodg@nlp.gov.pk.');
// Use direct connection IP, never an untrusted forwarded header. Store only a hash and counts.
$ip=hash('sha256',$_SERVER['REMOTE_ADDR']??'unknown');
$fp=@fopen($private.'/rate-limit.json','c+');
if(!$fp||!flock($fp,LOCK_EX)) fail(503,'Feedback is temporarily unavailable.');
$raw=stream_get_contents($fp,2000000);$state=$raw?json_decode($raw,true):[];if(!is_array($state))$state=[];
$now=time();$state=array_filter($state,fn($v)=>is_array($v)&&($v['until']??0)>$now);
if(($state[$ip]['count']??0)>=5||count($state)>=10000&&!isset($state[$ip])) {flock($fp,LOCK_UN);fclose($fp);fail(429,'Too many attempts. Please try again later.');}
$state[$ip]??=['count'=>0,'until'=>$now+3600];$state[$ip]['count']++;
rewind($fp);ftruncate($fp,0);$written=fwrite($fp,json_encode($state));fflush($fp);flock($fp,LOCK_UN);fclose($fp);
if($written===false)fail(503,'Feedback is temporarily unavailable.');
$to=$cfg['to']??'';if(!filter_var($to,FILTER_VALIDATE_EMAIL))$to='apstodg@nlp.gov.pk';
require $private.'/vendor/autoload.php';
$ref='NLP-'.strtoupper(bin2hex(random_bytes(6)));
try {
 $mail=new PHPMailer(true); $mail->isSMTP(); $mail->Host=$cfg['host'];$mail->Port=(int)($cfg['port']??587);$mail->SMTPAuth=true;$mail->Username=$cfg['username'];$mail->Password=$cfg['password'];$mail->SMTPSecure=$cfg['encryption']==='ssl'?PHPMailer::ENCRYPTION_SMTPS:PHPMailer::ENCRYPTION_STARTTLS;$mail->Timeout=15;$mail->CharSet='UTF-8';
 $mail->setFrom($cfg['from'],'NLP website feedback');$mail->addAddress($to);$mail->addReplyTo($data['email'],$data['name']);$mail->isHTML(false);
 $mail->Subject='[NLP '.$ref.'] '.$data['category'];
 $mail->Body="Reference: $ref\nName: {$data['name']}\nEmail: {$data['email']}\nCategory: {$data['category']}\nSubject: {$data['subject']}\n\n{$data['message']}";
 $mail->send();reply(200,['ok'=>true,'reference'=>$ref]);
} catch (Throwable $e) { error_log('NLP feedback SMTP failure '.$ref);fail(502,'Mail service could not accept the message. Please try again later or email apstodg@nlp.gov.pk.'); }
