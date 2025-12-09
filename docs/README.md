<p align="center">
  <img src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,fit=crop,q=95/GmS5nP6Bi3S30V7P/lg-Ubvkyq9sQZTKjpZc.png" alt="Lumixion Logo" width="100" height="100"/>
</p>

<h1 align="center">Angular Boilerplate built by Lumixion</h1>

<br>

This opinionated Angular starter focuses on the latest Angular features and best practices. It offers essential features for flexibility and scalability, minimizing unnecessary overhead. The codebase is lightweight yet robust, allowing developers to choose their preferred technologies like UI component libraries, state management, server-side rendering, etc. Its flexible boilerplate enables easy customization and adaptation to unique project requirements.

## ⚗️ Features

- [Angular 16](https://angular.io/docs)
- [esbuild](https://esbuild.github.io/)
- [Standalone components](https://angular.io/guide/standalone-components)
- [Signals](https://angular.io/guide/signals)
- [Lazy loading](https://angular.io/guide/lazy-loading-ngmodules)
- [PWA](https://angular.io/guide/service-worker-getting-started)
- [I18n](https://ngneat.github.io/transloco/)
- [TailwindCSS](https://tailwindcss.com/)
- OS/Light/Dark themes
- **🔗 MetaMask Wallet Integration** (Web3/Ethereum)
- Lightweight, fast, and built using state-of-the-art technology.

## 🔗 MetaMask Integration

This project includes a complete MetaMask wallet integration with the following features:

- ✅ Connect/Disconnect wallet functionality
- ✅ Display wallet address (shortened format)
- ✅ Automatic account change detection
- ✅ Automatic network change detection
- ✅ Unsupported network warnings
- ✅ Support for multiple networks (Mainnet, Sepolia, Goerli, Mumbai, Polygon)

**Quick Start**: See [QUICKSTART.md](QUICKSTART.md) for detailed instructions.

**Documentation**: See [SUBMISSION.md](SUBMISSION.md) for complete implementation details.

## ✅ Ready-to-use

### UI Frameworks

- [TailwindCSS](https://tailwindcss.com/)

### Icons

- [Iconify](https://iconify.design) - use icons from any icon sets [🔍Icônes](https://icones.netlify.app/).
- [@iconify/tailwind](https://docs.iconify.design/usage/css/tailwind/) - Pure CSS icons.

### Add-ons

- <https://github.com/ngneat/transloco>
- <https://github.com/tailwindlabs/tailwindcss>
  - <https://github.com/tailwindlabs/tailwindcss-aspect-ratio>
  - <https://github.com/tailwindlabs/tailwindcss-forms>
  - <https://github.com/tailwindlabs/tailwindcss-typography>
  - <https://github.com/tailwindlabs/prettier-plugin-tailwindcss>
- <https://github.com/iconify/iconify>
  - <https://github.com/iconify/iconify/tree/main/plugins/tailwind>
- <https://github.com/ethers-io/ethers.js> (Web3/Ethereum integration)

## ⚙ Prerequisites

- Node.js ([^16.14.0 || ^18.10.0](https://angular.io/guide/versions)): <https://nodejs.org/en/>

### Install dependencies

```sh
npm install
```

### Run project

```sh
npm run dev
```

---

## 📦 Deploy to Vercel

[![Deploy to Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/juanmesa2097/angular-boilerplate)

## 📦 Deploy to Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/juanmesa2097/angular-boilerplate)

## 🧙‍♂️ Commands

| Command         | Description                                              | npm                     | yarn                 | pnpm                 |
| --------------- | -------------------------------------------------------- | ----------------------- | -------------------- | -------------------- |
| `dev`           | Starts the development server                            | `npm run dev`           | `yarn dev`           | `pnpm dev`           |
| `dev:host`      | Starts the development server with a custom host         | `npm run dev`           | `yarn dev`           | `pnpm dev`           |
| `build`         | Builds the production code                               | `npm run build`         | `yarn build`         | `pnpm build`         |
| `watch`         | Builds the production code and watches for changes       | `npm run watch`         | `yarn watch`         | `pnpm watch`         |
| `test`          | Runs the unit tests                                      | `npm run test`          | `yarn test`          | `pnpm test`          |
| `test:e2e`      | Open Cypress                                             | `npm run test`          | `yarn test`          | `pnpm test`          |
| `test:headless` | Runs the unit tests in headless mode                     | `npm run test:headless` | `yarn test:headless` | `pnpm test:headless` |
| `lint`          | Runs the linter                                          | `npm run lint`          | `yarn lint`          | `pnpm lint`          |
| `lint:fix`      | Runs the linter and fixes any linting errors             | `npm run lint:fix`      | `yarn lint:fix`      | `pnpm lint:fix`      |
| `lint:staged`   | Runs the linter on staged files                          | `npm run lint:staged`   | `yarn lint:staged`   | `pnpm lint:staged`   |
| `stylelint`     | Runs the style linter                                    | `npm run stylelint`     | `yarn stylelint`     | `pnpm stylelint`     |
| `stylelint:fix` | Runs the style linter and fixes any style linting errors | `npm run stylelint:fix` | `yarn stylelint:fix` | `pnpm stylelint:fix` |
| `format`        | Formats the code with prettier                           | `npm run format`        | `yarn format`        | `pnpm format`        |
