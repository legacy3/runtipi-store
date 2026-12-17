# DaMail

Read and search several mailboxes in a unified inbox. Gmail uses IMAP and SMTP with OAuth, Microsoft accounts use Graph, and other providers can use encrypted IMAP and SMTP. All users of one instance share its mailboxes.

## Private setup

Enter the final HTTPS URL. Keep the host port closed. Create the first administrator over a trusted private connection before enabling the domain in Traefik. Use the same hostname for the URL and the Runtipi domain. An additional proxy login can interfere with OAuth callbacks and MCP.

In **Settings → OAuth apps**, configure the [provider clients](https://damail.app/docs/mailboxes/). Add each mailbox separately. Start with a short sync window. AI is optional. Review automation, provider costs and privacy before enabling analysis. Give external clients only read access. Direct sending through MCP OAuth is disabled by default.

## Backup and updates

Create a Runtipi backup with the app stopped. Protect the whole archive with encryption and restricted access. Restore the matching app.env, data and postgres directories together. Losing or replacing DAMAIL_MASTER_KEY makes saved credentials unusable. Check host permissions after lifecycle changes.

Review [release notes](https://github.com/gopkg-dev/damail/releases) before updating. Keep PostgreSQL on major version 17 unless performing a database migration. Use the Runtipi update action and verify sign-in, sync and storage before retiring the previous backup.

[DaMail documentation](https://damail.app/docs/) · [Logo and license](https://github.com/gopkg-dev/damail/blob/v0.6.0/LICENSE)

## Browser installation

The store adds a standalone web app manifest and icons to the bundled UI at startup. Use the browser's install or Add to Home Screen option over HTTPS. This requires a network connection to the server. No service worker stores messages offline.
