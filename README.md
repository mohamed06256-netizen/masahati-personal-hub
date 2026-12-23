# مساحتي — Personal Hub & Editorial Feed

A bilingual, responsive personal landing page and editorial feed. The site is static and can be hosted on GitHub Pages; its QR code is generated locally in the browser without a QR service.

## Publish with GitHub Pages

1. Open **Settings → Pages** in this repository.
2. Select **Deploy from a branch**, choose `main` and `/(root)`, then save.
3. Wait for the Pages deployment. The public site URL will appear on the Pages settings screen.

## Customize content

- Visit `/admin.html` on the published site.
- Use **Local preview** to experiment in this browser, or connect with a fine-grained personal access token limited to this repository and **Contents: Read and write** permission.
- The token is held only in page memory for the current admin session. Never add it to site files or share it; revoke it when finished on a shared device.
- Edit the profile, social links, and posts, then choose **Publish changes**. This commits updated `data.json` to the selected branch. You can export/import the JSON as a backup.

The site is not an authentication system. GitHub enforces write permissions for publishing; anyone with write access to the repository can change the published content. Use only a repository-specific fine-grained token, and do not keep the admin page open on an untrusted device.

## QR capacity

The bundled QR encoder is self-contained and supports URLs up to 78 UTF-8 bytes. The default GitHub Pages URL fits this limit. If you use a longer custom domain/path, shorten the URL before generating the QR card.
