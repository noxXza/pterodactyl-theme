# Nebula Theme for Pterodactyl

A dark purple "Nebula" theme with smooth animations for **Pterodactyl Panel 1.x**.

Based on [Pterodactyl Panel](https://github.com/pterodactyl/panel) (MIT License).

## What's included

- Dark navy and violet palette across the whole user panel (login, Console, Files, Databases, Schedules, Users, Backups, Network, Startup, Settings)
- Matching dark theme for the admin area (`public/themes/pterodactyl/css/nebula-admin.css`)
- Smooth page transitions, hover and click effects, modal pop-in, and staggered list animations
- Respects the "reduce motion" accessibility setting

## Build

### With GitHub Actions
1. Open the **Actions** tab, choose **Build Nebula**, then click **Run workflow**.
2. When it finishes, download the `nebula-builds` artifact (the `public/builds` folder).

### Locally (Node.js 22 or newer)
```
yarn install
yarn build:production
```

## Install on your panel

1. Copy the contents of this repository over your panel files.
2. Copy the generated `public/builds` folder into your panel's `public/` folder.
3. Run:
```
php artisan view:clear
```
4. Hard refresh the browser (Ctrl+Shift+R).

Back up your panel before replacing files.

## Files changed from upstream

`tailwind.config.js`, `public/themes/pterodactyl/css/nebula-admin.css`, `resources/views/layouts/admin.blade.php`, and several files under `resources/scripts/` (colors and transitions).

## License

MIT, same as Pterodactyl Panel. See [LICENSE.md](LICENSE.md).
