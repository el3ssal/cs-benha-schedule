# Archived Apps Script endpoint / أرشفة نقطة Apps Script

The former `gas/Code.gs` PDF-upload endpoint was reference code only and was
not deployed. It has been removed from the public repository and archived in
Ahmed's workspace.

It must not be deployed as written: it would commit directly to `main` with a
PAT, bypassing pull-request and code-owner review; its passcode-hash design
is pass-the-hash; and its global rate limits can be used for lockout denial
of service.

Any future upload feature requires a new design that opens a branch/PR for
review, uses salted/HMAC authentication, per-client rate limiting, deeper PDF
validation, and Ahmed's explicit approval before deployment.
