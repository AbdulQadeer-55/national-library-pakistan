<?php
// Copy outside the public web root as config.php; never commit real credentials.
return [
  'host' => 'mail.nlp.gov.pk', // Confirm SMTP host with NTC.
  'port' => 587, // Confirm port and encryption.
  'encryption' => 'tls', // tls (STARTTLS) or ssl (implicit TLS).
  'username' => '',
  'password' => '',
  'from' => '', // Authorized sender address; not a visitor address.
];
