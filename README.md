# CINEMIX

All Entertainment. One Destination. A dark, cinematic streaming and discovery site. Videos can play through YouTube embeds or local MP4 files stored in the project.

## Run it
1. Unzip the folder.
2. Open `index.html` in a browser (double-click works), or serve it: `python3 -m http.server 8000` then visit http://localhost:8000.
3. Internet is needed for thumbnails and the YouTube player.

Opening the static files is only a preview. Viewer accounts, admin features, server-stored reviews and admin uploads require the Node server below.

## Run the site with the admin panel
To serve the website and the secure admin panel from the same origin, run the Node server in `cinemix-secure/server`:
1. Install Node.js 18+.
2. Run `npm install` in `cinemix-secure/server`.
3. On the first run, set `ADMIN_USER` and `ADMIN_PASS` (at least 12 characters) before starting the server. In PowerShell:
   ```powershell
   $env:ADMIN_USER="your_username"
   $env:ADMIN_PASS="your-strong-password"
   npm start
   ```
4. Open the website at http://localhost:3000/ and the admin panel at http://localhost:3000/admin/.

The admin API, login/session handling, and security middleware remain in the secure server. Its private `cinemix-secure` files are not served as website files. For deployment requirements, see `cinemix-secure/README.md`.

## Publish the site and admin panel
This project includes a Render Blueprint in `render.yaml`. To publish it:
1. Push the complete project to a GitHub repository. Do not upload `cinemix-secure/server/data/` or any `.env` file.
2. In Render, create a new **Blueprint** and connect that repository. Render reads `render.yaml` and sets up the Node web service and persistent disk.
3. When prompted, enter your own admin username and a unique password of at least 12 characters in the `ADMIN_USER` and `ADMIN_PASS` environment fields. Do not use the example credentials from this README or commit real credentials.
4. Deploy. Open the Render URL for the website; the admin login is at the same URL with `/admin/` appended.

The Blueprint uses Render's paid `0.5c-512mb` web-service plan and a 10 GB persistent disk so admin data, the session signing key, viewer accounts and uploaded files survive redeploys. It also enables the server's existing trusted-proxy setting for Render's reverse proxy. Hosting and disk charges apply; check Render's current pricing before deploying. Attach a custom domain in Render if desired. Keep HTTPS enabled and back up the persistent data. Serve the site and API from the same origin; the current viewer session flow is not configured for a separate static frontend domain.

Viewer accounts and admin content are connected to the Node server. Published admin videos are served through the server and appear in the site's catalog; drafts are not publicly playable. Viewer watchlist/history and site preferences remain in the browser. Account name, username, email, optional phone/city, profile photo, and moderated reviews are stored server-side. Email verification and password-reset email are not configured.

## Add videos
- **Normal videos** (movie, cartoon, documentary, short): `videos/videos.js`
- **Episode videos** (series, anime): `videos/episodes.js`
- **Your local MP4 files**: put the files in the project (for example `videos/my-film.mp4`) and manage their metadata separately in `videos/local-videos.js`.

Copy one `{ ... }` block, paste your YouTube link, title and description, save, refresh. The format is explained in the comment at the top of each file.
For local content, add an object with a project-relative `path` (for example `videos/my-film.mp4`); do not put MP4 paths in the YouTube catalogs. Local episodes can use `path` on each episode object.
Any video that has `seasons` (or `episodes`) is detected as an episode video automatically: the watch page then shows an "All episodes" button and a Season dropdown, and Next/Previous Episode work across seasons.
The sample videos are open Blender Foundation films used as placeholders. Replace them with videos you are authorised to embed.

## Check your links
Open `videos/check-links.html` over `http://` (Live Server) and press **Check all links**. It tests every video and episode and lists the ones that cannot play (wrong or placeholder link, private or removed video, or embedding turned off by the owner).

## Random videos
Home (hero, Featured, Explore), Search and Related lists show videos in a new random order on every refresh. The hero also rotates every 6 seconds. Recently Added stays sorted by date.

## Viewer accounts and video access
You can browse as a guest. Branded watch/detail pages ask viewers to sign in, and account sessions are verified by the Node server. Published admin uploads are publicly playable through the server; a published video is not private or paywalled, and anyone with its media URL can access it. Existing local MP4s placed in the public project tree also remain directly reachable.

The browser-side `account/auth-service.js` calls the server; password hashes and session tokens are never stored in browser storage. The server stores account credentials and profile data. Email verification and password-reset email are not configured, so set up a mail provider before relying on account recovery.

## What is included
Homepage with Video Hub, Login/Sign Up, Account (photo upload, profile, delete), Saved Videos, Watch History, Recently Watched / Added, Search with suggestions, Movie / Series / Anime details, Watch page, Settings (theme, language, notifications, privacy, password), footer and info/legal pages.

## Structure
`index.html`, `videos/` (`videos.js` normal videos, `episodes.js` series/anime), `account/` (login, signup, account page, auth service), `pages/` (other pages), `css/`, `js/`, `assets/`, `docs/`.

## Demo vs production
Viewer accounts are stored server-side with bcrypt password hashes and HttpOnly session cookies. Saved videos, watch history, theme and preferences remain in browser storage and are not private from someone with access to that browser. Account registration asks for name, username and email; phone and city are optional. Email verification and password-reset email are not configured, so users who forget a password must contact the site owner. Published admin videos are publicly playable by design; drafts and uploaded source files are not directly exposed. Public reviews appear only after admin approval.
Legal pages are templates. Have them reviewed against your business details and applicable laws before launch.

<!-- VIDEO PLAYER SECURITY START -->
The player applies basic frontend protections: CINEMIX controls replace the native MP4 control bar, the usual download control is not shown, right-click and dragging are suppressed on the player surface, and Picture-in-Picture is disabled where supported. The YouTube embed also hides its normal controls where the player/API allows it. These measures are deterrents only: they do not prevent Developer Tools, screen capture, or determined downloading. Right-click suppression does not protect a video from Developer Tools.

Local MP4 files in a publicly served project folder have public URLs and can still be accessed directly. The admin backend does not add protected playback or authorized media delivery. YouTube playback remains governed by YouTube and each video's embedding settings.
<!-- VIDEO PLAYER SECURITY END -->
