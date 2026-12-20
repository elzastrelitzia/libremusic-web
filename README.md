# libremusic web

Marketing and download site for [libremusic](https://github.com/elzastrelitzia/libremusic), an Android music player for YouTube Music.

The site itself does not host the app. Every download link points at the project's GitHub releases.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run lint    # eslint
```

## Release data and screenshots

Both are read from the GitHub API at build time, never from a local copy:

- `app/lib/release.ts` reads the newest release for version, APK size, and publish date. The download buttons link straight to the release asset, so there is no APK in this repository and no version to keep in sync.
- Screenshots come from `assets/screenshots/{tag}/` in the app repository, served through GitHub's CDN. The version folder is listed first, then the folder root, so the newest release appears on the left and older shots follow on the right.

Both calls run during `next build`. GitHub Pages is a static host, so the data is frozen at build time and a new release appears on the next deploy, which runs on every push to `master`. Add a nightly `schedule` trigger to `deploy.yml` if you want it to refresh without a push. If either API call fails the page still renders: the download buttons fall back to the releases page, and the screenshot section unmounts.

Brand assets in `public/` are copies of files from the app repository. The favicon and Open Graph image come from the Play Store icon.

## Deployment

Two targets, one codebase:

- **GitHub Pages**, at `/pulse-web/`. `.github/workflows/deploy.yml` builds on every push to `master` and publishes `out/`. Note the branch is `master`, not `main`.
- **Vercel**, at the domain root. Import the repo and change nothing; Vercel runs `npm run build` and serves `out/`.

Why: GitHub Pages serves the repo from a subpath, Vercel from `/`. `next.config.ts` reads `BASE_PATH` and defaults to empty, so an unset variable gives a root deploy. The workflow sets `BASE_PATH=/pulse-web`. Building for Pages by hand needs the same variable:

```sh
BASE_PATH=/pulse-web npm run build
```

- `public/.nojekyll` stops Pages from trying to build a Jekyll site.
- Set `NEXT_PUBLIC_SITE_URL` if you move to a custom domain, so Open Graph and sitemap URLs resolve. It defaults to the Vercel deployment.

`basePath` rewrites Next's own assets but not files in `public/`, so hand-written `<img src>`, metadata icon paths, and the trail's CSS `url()` read `NEXT_PUBLIC_BASE_PATH` instead of hardcoding the slug. One variable feeds both.

## License

libremusic is GPL-3.0. See [LICENSE](https://github.com/elzastrelitzia/libremusic/blob/main/LICENSE) in the app repository.

libremusic is based on [ViTune](https://github.com/bartoostveen/ViTune) and [ViMusic](https://github.com/vfsfitvnm/ViMusic). It is not affiliated with YouTube or Google LLC.
