# News that updates itself

`backend/news/update.php` runs on the server every hour. It collects new stories, saves their photographs in full size and publishes them on the website. Nobody needs to edit the website.

| Source | Needs |
|---|---|
| [heritage.pakistan.gov.pk](https://heritage.pakistan.gov.pk/) news | Nothing. On from the start |
| Facebook: National Library of Pakistan | A Page access token from an admin of that page |
| Facebook: National Heritage & Culture Division | A Page access token from an admin of that page |

## Turn it on in Plesk

1. Set up the website first, as described in [PLESK.md](PLESK.md). The updater is already in `nlp-feedback-private/news`.
2. Open `nlp-feedback-private/news/config.php`. For a test address, change `httpdocs` to the name of its folder.
3. In the PHP settings, check that `curl`, `gd`, `dom`, `mbstring` and `exif` are on. PHP must be able to write to `media/news` in the website folder and to `nlp-feedback-private/news`.
4. Open *Scheduled Tasks → Add Task → Run a PHP script*. Choose `nlp-feedback-private/news/update.php`, PHP 8.2 or newer, and *Hourly*.
5. Press *Run Now*. The last line should say how many stories were published. Choose to be notified about **errors**, so an expired token is noticed.

## Connect Facebook

An admin of the Facebook page does this once, with their own account. Menu names on Meta's site change from time to time.

1. At [developers.facebook.com](https://developers.facebook.com/apps/), create an app for the organisation.
2. Give it the `pages_show_list` and `pages_read_engagement` permissions for the page.
3. Make a **long-lived Page access token**. In Meta Business Suite this is done with a *system user*. Meta's *Access Token Debugger* shows when a token ends.
4. Put the token between the quotes after `'token' =>` for that page in `config.php` on the server, and run the task again.

A token is a password. Type it only into that file. Never send it in a chat or email, and never commit it.

Meta may ask the organisation to verify itself or pass a review first, mainly when the app and the page belong to different organisations.

## For whoever posts on Facebook

- The first line becomes the headline, so keep it short and clear.
- Upload the original photographs from the camera, not copies sent through WhatsApp. At least 1,600 pixels wide is best.
- Add `#Important` or `#اہم` for a closure or urgent notice. It then appears in a gold strip at the top of the homepage for two weeks.
- A post without text is not shown. An edited post is updated within the hour, and so is a recently deleted one.

## Good to know

- To hide one story, put its web address in the `hide` list in `config.php`.
- If a source is unavailable, the news already published stays and the task reports an error.
- When Facebook and the website both describe one event, the written story stays and takes the larger photographs.
- The Division's website is read from its pages. If that site is redesigned, the updater reports "No news found" and needs a small change.
- `graph` in `config.php` names Meta's version. Move to a newer one before Meta retires it, after about two years.
