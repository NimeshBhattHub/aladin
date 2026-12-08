# Getting Aladin onto your computer (no coding)

Aladin is a desktop app (Mac, Windows, Linux). Your computer can't run this source folder directly: it has to be
built into an installer first. GitHub builds it for you, free, in about 20 minutes. You do this once.

## 1. Put the folder on GitHub

1. Sign in at github.com (or create a free account).
2. Install **GitHub Desktop** from desktop.github.com and sign in with the same account.
3. Unzip `aladin-source.zip`. You get a folder named `aladin`.
4. In GitHub Desktop: **File → Add local repository…** → pick the `aladin` folder. When it says it isn't a
   repository yet, click **create a repository**, keep the name `aladin`, and click **Create repository**.
5. Click **Publish repository**. Untick "Keep this code private" if you want it public (either works), then
   **Publish**.

## 2. Let GitHub build the installers

1. Open your repository on github.com (`github.com/<your-name>/aladin`).
2. Go to the **Actions** tab. If GitHub asks, click **I understand my workflows, go ahead and enable them**.
3. In the list on the left pick **Release**, then **Run workflow** → **Run workflow**.
4. Wait for the green tick (about 15–25 minutes). The Linux build may show a warning; that's allowed.

The build automatically points Aladin's "check for updates" and "report a problem" links at your repository.

## 3. Download and install

1. Go to the **Releases** section of your repository (right-hand side of the main page). You'll see a draft
   release **Aladin v0.3.0**. Open it and download:
   - Mac with Apple chip (M1–M4): `Aladin-macos-arm64.dmg`
   - Older Intel Mac: `Aladin-macos-x64.dmg`
   - Windows: `Aladin-windows-x64-setup.exe`
   - Linux: `Aladin-linux-x64.AppImage` or `.deb`
2. **Mac:** open the .dmg and drag Aladin into Applications. The first time, right-click Aladin in Applications →
   **Open** → **Open** (the app isn't signed with an Apple developer certificate, so macOS asks once).
3. **Windows:** run the setup file. If SmartScreen appears, click **More info → Run anyway** (same reason: no paid
   code-signing certificate).
4. Press **Publish release** on the draft if you want the in-app "Check for updates" to find it later.

## 4. First run

- The setup guide opens: pick a look (ALADIN is the golden orb), grant the permissions it asks for, and connect an
  AI. A free Gemini key from aistudio.google.com works; so do Claude or ChatGPT subscriptions, or a local model.
- Say **"Hey Aladin"** (turn on hands-free in Listening), or hold **Control + Option** (Mac) /
  **Ctrl + Alt** (Windows) and talk.
- Click Aladin's icon in the menu bar (Mac) or system tray (Windows) to open the glass settings panel.
- Everything Aladin keeps (settings, memory, chats) lives in the `Aladin` folder in your home folder.

## Shipping a new version later

Change the version number in three places — `showcase/tauri/src-tauri/tauri.conf.json`,
`showcase/tauri/src-tauri/Cargo.toml` and the `name = "jarvis"` entry in `showcase/tauri/src-tauri/Cargo.lock` —
add a line to `showcase/panel/whatsnew.json`, push, and run **Release** again.

## Licence

Aladin is built on Jarvis (Eric Tech) and Roamies (Ken Kai) under the AGPL-3.0. If you give the app to other
people, keep the source public (your GitHub repository does that) and keep the credits in README.md.
