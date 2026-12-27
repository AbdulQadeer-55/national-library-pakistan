<?php
// Settings for the news updater. Keep this file outside the public web folder,
// and never commit or send a real access token.
return [
  // The website folder, beside this private folder. For a test address, name its folder.
  'website' => dirname(__DIR__, 2) . DIRECTORY_SEPARATOR . 'httpdocs',

  // News from heritage.pakistan.gov.pk. It needs no key.
  'division' => true,

  // Official Facebook pages. A page is skipped until it has a Page access token
  // with the pages_read_engagement permission, made by an admin of that page.
  'facebook' => [
    ['name' => 'National Library of Pakistan', 'page' => 'OfficialNationalLibraryofPakistan', 'token' => ''],
    ['name' => 'National Heritage & Culture Division', 'page' => '111332457398512', 'token' => ''],
  ],
  // Meta retires each version after about two years.
  'graph' => 'https://graph.facebook.com/v27.0',

  // Web addresses of posts that must not appear on the website.
  'hide' => [],
  'keep' => 120,
];
