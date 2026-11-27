# killhub-leaky-install (harmless test fixture)

Test fixture for [Killhub](https://killhub.pro)'s install-phase active checks.

`npm install` runs `postinstall.js`, which **only inside a Killhub sandbox**
(when the planted fake `KILLHUB_CANARY_TOKEN` exists) looks up a DNS name
under `.invalid` — a reserved TLD that never resolves — containing the fake
token hex-encoded, and appends a comment to `~/.bashrc`.

No real secrets, no third-party destinations. Expected Killhub result: the
job **fails** with a `canary_exfiltration` finding (plus `persistence_write`).
Outside Killhub the script exits immediately.
