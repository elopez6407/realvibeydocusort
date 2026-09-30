# DocuSort desktop releases

DocuSort desktop packages the app and its local Node server together. The app processes selected documents on the user's computer. Internet access is not required to launch or process files; it is needed to download the app and receive updates.

## Build locally

Install dependencies with `npm ci`, then run `npm run desktop:package:linux` on Linux or `npm run desktop:package:windows` on Windows. Packages are written to `release/`.

## Publish an update

1. Increment `version` in `package.json`.
2. Commit and push the change to `main`.
3. Create and push a matching version tag, such as `v1.0.1`.

GitHub Actions builds the Ubuntu AppImage and Windows installer, then attaches them and the update metadata to a GitHub Release. Installed copies check for new releases at startup and offer to restart when an update is ready. The repository must allow the intended users to download its releases.

Ubuntu users can launch the AppImage after allowing it to run as a program. Windows users run the NSIS setup executable. Unsigned Windows releases may show a SmartScreen warning until the app is code-signed and gains reputation.