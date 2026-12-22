# Sathwik Boorla | Portfolio

[Live site](https://chilly-potential-796362.framer.app/)

This is a snapshot of the published Framer portfolio. Framer generated and bundled the JavaScript. The editable canvas and original React source are outside this archive.

- `index.html` loads local assets and omits the Framer analytics script.
- `original/index.html` contains the exact HTML response from the live site, with its original external URLs.
- `sites/` contains the published JavaScript modules, search indexes and icons.
- `assets/` contains the fonts.

## Preview

Open this folder in VS Code. Use **Live Server** on the top-level index.html, or run the following in the folder with Node.js installed.

```sh
npx serve .
```

Open the localhost link printed in the terminal. ES modules need an HTTP server. External links and some Framer services still require internet access. Changes in Framer do not sync to this snapshot.

## GitHub

Create an empty repository called `sathwik` under your GitHub account. Leave README, license and gitignore unchecked. Run these commands in the extracted folder using Git for Windows.

```sh
git init -b main
git add .
git commit -m "Add published portfolio"
git remote add origin https://github.com/sathwikboorla2007/sathwik.git
git push -u origin main
```

If the repository name is taken, create a new empty repository and substitute its URL. Review the author name and email configured in Git before committing. Use your GitHub no-reply address to keep your personal email private.
