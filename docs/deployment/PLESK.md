# Uploading to Plesk (Windows, IIS)

Publish on a test address first. The live website stays untouched until step 7.

## What you need

- `website.zip`: the public website, with `web.config` and `api/feedback.php`.
- `nlp-feedback-private.zip`: mail settings and the mail library. This is never public.

`bash scripts/package-plesk.sh` makes both in `release/`. It needs Node.js, and Composer for the mail library.

Server folders when finished:

```text
(subscription folder)
├── httpdocs/                  the live website
├── new.nlp.gov.pk/            the test website
└── nlp-feedback-private/      beside them, never inside
    ├── config.php
    ├── composer.json
    ├── news/                  the news updater; see NEWS.md
    └── vendor/
```

## Steps

1. **Back up.** In Plesk, open *Backup Manager* and make a full backup. Download a copy of `httpdocs` too.
2. **Make the test address.** *Websites & Domains → Add Subdomain*, for example `new.nlp.gov.pk`. Note its document root. The folder must sit directly beside `httpdocs`; if it is deeper, the form cannot find its settings.
3. **Set PHP.** Open *PHP* for the subdomain, turn PHP on and choose 8.5 (8.2 is the minimum). Check that the `openssl` and `mbstring` extensions are on and `display_errors` is off.
4. **Upload the website.** In *File Manager*, open the subdomain's folder. **If a `web.config` is already there, download it first.** It may hold Plesk's own PHP settings: keep its `<handlers>` section and copy it into ours, inside the first `<system.webServer>`. Then upload `website.zip`, extract it so `index.html` is directly in the folder, and delete the zip.
5. **Upload the private folder.** Go up one level, beside `httpdocs`, and extract `nlp-feedback-private.zip` there. Edit `config.php` with the mail server, port, encryption, username, password, sender address and the address that receives the forms. PHP must be able to **write** to this folder, because it stores a small counter against spam.
6. **Add SSL and test.** Issue a certificate for the subdomain, turn on the redirect from HTTP to HTTPS, and go through the checks below.
7. **Go live.** With approval, repeat step 4 in `httpdocs`. Move the old files to a dated folder **outside** `httpdocs` first. Old addresses such as `/about_nlp.html` and `/downloads/…` stop working unless those files are kept: the new website still links to some of them, so keep them in place until each one is replaced.

For news that updates itself, continue with [NEWS.md](NEWS.md).

## Checks

| Open | Expect |
|---|---|
| The homepage | Pictures and fonts appear |
| Any page, then refresh | The same page |
| `/api/feedback.php` | A short line starting `{"csrf":` |
| `/nlp-feedback-private/config.php` | Not found |
| Feedback form | A reference number, and the message arrives at apstodg@nlp.gov.pk |
| Membership form | The same |
| Two people sending from different networks | Both succeed |

## If something goes wrong

- **Error 500.19:** the server does not allow one of our settings. The error page viewed on the server names the line. The `httpErrors` block and the `clientCache` blocks can be removed safely.
- **Pictures missing (404):** the `staticContent` section of `web.config` is not being used.
- **"Online feedback is not enabled":** `config.php` was not found, a value is empty, or `vendor` is missing.
- **"Feedback is temporarily unavailable":** PHP cannot write to `nlp-feedback-private`.
- **"Mail service could not accept the message":** wrong mail server, port or password, or outgoing mail is blocked.
- **"Too many attempts" for everyone:** visitors reach PHP through a proxy and share one address. Tell the developer; the limit needs to use the proxy's trusted header.
- **To undo:** restore the backup from step 1.

## Later updates

Upload the new `website.zip` over the old files. Leave `nlp-feedback-private` alone, so the mail password is not overwritten.

Tested before upload: the packaged files with these headers and file types on a stand-in server, and both forms with PHP 8.3 and a local mail server. Not tested: IIS itself, PHP 8.5, or the Library's mail account.
