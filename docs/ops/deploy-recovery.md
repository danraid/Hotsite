# Recovery: VPS SSH connection failure

The static site is built before contacting the VPS. The deployment workflow retains
the `dist/` directory as an Actions artifact for seven days, even if the SSH step fails.

## Diagnose the production connection

1. Confirm the VPS is online in its hosting console.
2. Confirm `VPS_HOST` is the current public origin address or hostname (not a CDN proxy).
3. Confirm `VPS_PORT` matches the SSH listener. Default: 22.
4. Use the VPS console to check the SSH service and listening ports, for example
   `sudo systemctl status ssh` (or `sshd`) and `sudo ss -lntp`.
5. Check the hosting firewall and operating-system firewall. Do not disable either
   or expose administrative access broadly. Prefer a restricted, authenticated deployment route.
6. Confirm the SSH user and key after TCP connectivity works.
7. Re-run the workflow after correcting the network issue.

## Manual recovery

In Actions, select **Deploy to VPS**, then **Run workflow** on main with
`build_only` enabled to generate a downloadable package without attempting SSH.
Download the artifact, extract the files, and upload them through an authorized
hosting console or SFTP session to the confirmed document root.
For the existing VPS configuration, the production target is `/var/www/hotsite`.
Back up the existing files first. Do not remove unrelated files or change the web root
without verifying the server configuration.

Set production public configuration variables before building. Keep the existing
indexing approval policy. Confirm that all four language routes and the new UI
are present over HTTPS after publishing.

A successful artifact build is not evidence that the public site has been updated.
