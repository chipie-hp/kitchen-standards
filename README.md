# BSG Kitchen Standards on GitHub + Vercel + Supabase

Nothing is typed in the app. Staff just log in with their name and PIN and the app syncs by itself.

1. **Supabase**: SQL Editor -> paste `supabase_setup.sql` -> Run.
2. **GitHub**: put this whole folder in a repository.
3. **Vercel**: Add New Project -> import the repository (no build settings needed).
4. **Vercel -> Settings -> Environment Variables** (then Redeploy):
   - `SUPABASE_URL` = Project URL (Supabase -> Project Settings -> API)
   - `SUPABASE_SERVICE_KEY` = service_role key (keep it only here)
   - `BSG_ORG` = `bsg` (optional; must match the row in the SQL)
5. Open the Vercel link on each phone. Log in with your PIN. First time ever: Admin, PIN 1234. Change it under Users.

## Install as an app (Android and PC)

After deploying on Vercel, open your Vercel link in **Chrome** or **Edge**:

- **Android (Chrome):** tap **Install the app** on the login screen (or the browser menu ⋮, then *Install app* / *Add to Home screen*). The BSG icon appears on the home screen and the app opens full screen.
- **Windows / Mac / Chromebook (Chrome or Edge):** click **Install the app** on the login screen, or the install icon at the right end of the address bar. It opens in its own window with a desktop/Start-menu icon.
- **iPhone / iPad (Safari):** Share, then *Add to Home Screen*.

The installed app opens even without internet (saved data stays on the device and syncs when the connection returns). The Vercel link keeps working as before; installing is optional. Updates arrive by themselves the next time the app opens online.

## Photos in reports and the session viewer

- Summary / Sessions tab: tap a session to see every answer, note and photo, including earlier sessions.
- When you press Print, PDF or Word on a report that has photos, the app asks **With photos** or **Without photos**.
