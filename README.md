# cPanel deployment pilot

A zero-dependency Node.js sample for an isolated test domain. Run `npm ci`, `npm test`, then `npm start`. No build step or database is required.

The homepage and `/health` report the version in package.json. A release increments the version and updates the lockfile so we can compare GitHub with the running app. The server uses hosting-provided PORT (default 3000).

Do not connect this repo to a production domain. No credentials or real data belong in this repository.
