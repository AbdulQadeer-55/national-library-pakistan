<?php
// Copy outside the public web root as config.php; never commit real credentials.
return [
  'host' => 'mail.nlp.gov.pk', // Confirm SMTP host with NTC.
  'port' => 587, // Confirm port and encryption.
  'encryption' => 'tls', // tls (STARTTLS) or ssl (implicit TLS).
  'username' => '',
  'password' => '',
  'from' => 'noreply@nlp.gov.pk', // Sender. The account above must be allowed to send as it.
  'to' => 'apstodg@nlp.gov.pk', // Who receives the forms. If you change it, update the privacy page too.
];
