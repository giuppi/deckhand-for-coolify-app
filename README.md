<p align="center">
  <img src=".github/assets/logo.png" alt="Deckhand for Coolify logo" width="96" height="96">
</p>

<h1 align="center">Deckhand for Coolify</h1>

<p align="center">
  An Android app to manage your <a href="https://coolify.io/">Coolify</a> instances from your phone: applications, databases, services, servers and deployments.
</p>

<p align="center">
  <sub><b>Unofficial.</b> An independent community project, not affiliated with, endorsed by, or maintained by the Coolify team. Formerly <b>Coolify Manager</b>.</sub>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Expo-57.0-000020?logo=expo&logoColor=white" alt="Expo">
  <img src="https://img.shields.io/badge/v-1.6.0-blue" alt="App Version">
  <img src="https://img.shields.io/badge/License-MIT-61dafb" alt="License">
</p>

<p align="center">
  <img src=".github/assets/hero.png" alt="Deckhand for Coolify showing the Resources screen" width="800">
</p>

## Download

- **Android**: [Google Play](https://play.google.com/store/apps/details?id=com.ontech7.coolifyManager)
- **Chrome**: the companion extension, [Deckhand for Coolify for Chrome](https://github.com/ontech7/deckhand-for-coolify-extension)
- **Website**: [deckhand.losav.cc](https://deckhand.losav.cc)

## Highlights

- **Every resource, one screen**: applications, databases and services in one list, with a live status summary, filters and search, across multiple Coolify instances.
- **Deploy, restart, roll back**: one-tap start, stop, restart and deploy, Force Rebuild, and rollback to an earlier image (Coolify 4.3+).
- **Watch the build as it happens**: live build log, cancel from the header, full log when it's done, and the deployment history with commit details.
- **Tail your logs, skip the SSH**: live logs for applications, databases and every service container (Coolify 4.2+).
- **Databases and services**: connection details with the password masked, scheduled backups with "Back up now", and per-container restart, start/stop and logs for services (Coolify 4.2+).
- **Servers**: health status, running resources, proxy restart and Docker cleanup (Coolify 4.3+).
- **Works with your Coolify**: the API version is detected when you test the connection, and features your server lacks are explained instead of failing.
- **Private by design**: the server URL and API token stay on the device in Expo Secure Store, and requests go straight to your Coolify server. No analytics, no tracking.

## Configure Your Server

1. Enable API Access in Coolify (Settings → Advanced → API Access).
2. Create an API token with `read`, `write`, `deploy`, and `read:sensitive` permissions.
3. In the app, open Settings, enter the server URL (https://coolify.example.com), paste the token, test the connection, and save.

## Development

```bash
git clone https://github.com/ontech7/deckhand-for-coolify-app.git
cd deckhand-for-coolify-app
yarn install
yarn start
```

The app runs in a development build, not in Expo Go. See [CLAUDE.md](CLAUDE.md) for building and installing the dev client on an Android device.

### Tech Stack

- **Expo SDK** 57
- **React** 19.2
- **React Native** 0.86
- **TypeScript** 6.0

## License & Credits

MIT License. See [LICENSE](LICENSE). Privacy policy: [PRIVACY.md](PRIVACY.md).

Built by Andrea Losavio • [LinkedIn](https://www.linkedin.com/in/andrea-losavio/) – [Website](https://andrealosavio.com)

## Acknowledgments

- [Coolify](https://coolify.io/) - The amazing self-hostable Heroku/Netlify alternative

## Disclaimer

Deckhand for Coolify is an independent community project. It is not affiliated with, endorsed by, or maintained by the Coolify team or coolLabs. "Coolify" is used only to say which platform the app works with. The app was called Coolify Manager until December 2026 and was renamed at the Coolify team's request.

---

Made with ❤️ for the Coolify community
