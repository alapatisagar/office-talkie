# Deploy OfficeTalk on Cloudflare (free, always on, no card)

There are 6 steps and it takes about 15 minutes. You only do this once. After that, every `git push` updates the site by itself.

---

## Step 1: Create a free Cloudflare account
1. Open <https://dash.cloudflare.com/sign-up>.
2. Enter your email and a password, then click **Sign up**.
3. Open the verification email from Cloudflare and click the link.
4. If Cloudflare asks what you want to build, skip it. No card is needed.

## Step 2: Make your GitHub repo private (protects the admin PIN)
The PIN `1210` is written in `wrangler.jsonc`, so the repo must not be public.
1. Open <https://github.com/alapatisagar/office-talkie>, then click **Settings**.
2. Scroll to the bottom (**Danger Zone**), click **Change visibility**, choose **Make private**, and confirm.
   (Skip this if it's already private.)

## Step 3: Put the new files in your project folder
1. Download **office-talkie-cloudflare.zip** to your **Downloads** folder.
2. Open your `office-talkie` folder in File Explorer (the one that has `push_to_github.ps1`).
3. Click the address bar at the top, type `powershell`, and press **Enter**. A PowerShell window opens in that folder.
4. Copy and paste these lines into PowerShell and press **Enter**:

```powershell
# 1) remove the old Render / Express files (your git history stays safe)
Remove-Item -Recurse -Force server.js, package-lock.json, render.yaml, railway.json, koyeb.yaml, vercel.json, firebase.json, Procfile, Dockerfile, keepalive.js, generate_cartoons.js, api, .github, public -ErrorAction SilentlyContinue

# 2) unzip the new version into this folder
Expand-Archive -Path "$HOME\Downloads\office-talkie-cloudflare.zip" -DestinationPath . -Force

# 3) check: you should see public, src, test, wrangler.jsonc, package.json, DEPLOY.md
Get-ChildItem
```

## Step 4: Push to GitHub
In the same PowerShell window:

```powershell
git add -A
git commit -m "Move OfficeTalk to Cloudflare (free, always on) + admin PIN"
git push origin master
```

If you see `src refspec master does not match`, your branch is called `main`. Use `git push origin main` instead.

## Step 5: Connect GitHub to Cloudflare
1. Go to <https://dash.cloudflare.com>. In the left menu click **Compute (Workers)**, then **Workers & Pages**.
2. Click **Create application**.
3. Next to **Import a repository**, click **Get started**.
4. Click **Connect GitHub**. A GitHub window opens: choose **Only select repositories**, pick **office-talkie**, and click **Install & Authorize**.
5. Back in Cloudflare, select **office-talkie** from the list.
6. On the settings page, check these values:

| Setting | Value |
|---|---|
| Project name | `office-talkie` (must match exactly) |
| Build command | *(leave empty)* |
| Deploy command | `npx wrangler deploy` |
| Production branch | `master` (or `main` if that's your branch) |

7. Click **Deploy**. Wait 1–2 minutes until it shows **Success**.

## Step 6: Open and test your site
1. On the Worker page, copy the link that looks like
   `https://office-talkie.YOUR-NAME.workers.dev`
2. **On your laptop:** open the link, tap **👑 Fast Join as Sagar Alapati (Admin)**, type PIN **1210**, then click **Connect & Talk**. The 👑 Admin Control Panel should appear.
3. **On your phone:** open the same link in Chrome (Android) or Safari (iPhone), choose **Quick Guest Login**, and allow the microphone.
4. Hold **HOLD TO TALK** on one device and listen on the other.
5. **Optional:** on the phone, use the browser menu and choose **Add to Home Screen** to get an OfficeTalk app icon.

Share the link with your team. That's it.

---

## After it works
- **Turn off Render:** in the Render dashboard, open the `office-talkie` service, go to **Settings**, and click **Delete Web Service**. It's no longer needed.
- **Update the app:** edit files, then run `.\push_to_github.ps1`. Cloudflare redeploys in about a minute.
- **Change the PIN:** edit `"ADMIN_PIN": "1210"` in `wrangler.jsonc`, then push.

## Admin rules
- Names containing **Sagar** or **Admin** need the PIN. Everyone else joins normally.
- The PIN is checked on the server, so it can't be bypassed from the browser.
- After 5 wrong tries, that connection is blocked until the page is reloaded.
- Each device remembers the PIN after the first correct login, so it reconnects automatically.

## If something goes wrong

| Problem | Fix |
|---|---|
| Build fails with "name mismatch" | The Cloudflare project name must be `office-talkie`, the same as `name` in `wrangler.jsonc` |
| Build fails on `npm` | Make sure the old `package-lock.json` was deleted in Step 3, then push again |
| Phone mic doesn't work | Use the `https://` link, and allow the microphone in the browser's site settings |
| "Wrong admin PIN" | Check `ADMIN_PIN` in `wrangler.jsonc`. After changing it, push and wait for the deploy to finish |
| No sound on iPhone | Tap anywhere on the page once (iPhones block sound until you tap), and check the silent switch |

## Free plan limits (plenty for 8–10 people)

| Limit (per day, resets 5:30 AM IST) | Rough capacity |
|---|---|
| 100,000 room requests (20 voice/chat messages = 1) | About 45 hours of someone talking per day |
| 13,000 GB-s room awake time | A full 24 hours uses about 10,800 |
| Website files | Unlimited |

Nothing is stored. When the last person leaves, the room and all chat and notes are wiped.
