# مساحتي — Personal Hub & Editorial Feed

A bilingual, responsive personal landing page and editorial feed. The site is static and can be hosted on GitHub Pages; its QR code is generated locally in the browser without a QR service.

## Publish with GitHub Pages

1. Open **Settings → Pages** in this repository.
2. Select **Deploy from a branch**, choose `main` and `/(root)`, then save.
3. Wait for the Pages deployment. The public site URL will appear on the Pages settings screen.

## Customize content

- Visit `/admin.html` on the published site.
- Use **Local preview** to experiment in this browser, or connect with a fine-grained personal access token limited to this repository and **Contents: Read and write** permission.
- The token stays in page memory for the active admin session and is never saved to browser storage. Revoke it after use on a shared device.
- Edit the profile, social links, and posts, then choose **Publish changes**. This commits updated `data/content.json` and uploaded images to the selected branch. Export/import JSON backups from the admin panel.

GitHub, not the static admin page, enforces repository write permissions. Anyone authorized to write to the repository can change the published content. Use a repository-specific fine-grained token and do not leave the admin page open on an untrusted device.

The bundled QR encoder is self-contained and supports UTF-8 URLs through QR version 10-M. The default Pages URL fits its capacity.
