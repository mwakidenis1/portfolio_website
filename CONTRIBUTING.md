# Contributing

Thank you for your interest in improving this portfolio.

## Set up the project

1. Install [Node.js](https://nodejs.org/) 18 or later and npm.
2. Fork and clone the repository:

   ```bash
   git clone https://github.com/<your-account>/portfolio_website.git
   cd portfolio_website
   ```

3. Install dependencies and start the development server:

   ```bash
   npm install
   npm run dev
   ```

## Make a change

- Create a branch from `main` for your change.
- Keep changes focused and follow the existing TypeScript, React, and Tailwind CSS patterns.
- Check that the affected pages work at mobile and desktop sizes and in both light and dark themes when relevant.
- Avoid committing credentials, generated build output, or unrelated formatting changes.

## Validate

Run the available checks before opening a pull request:

```bash
npm run lint
npm run build
```

## Open a pull request

- Push your branch and open a pull request against `main`.
- Describe the problem and your solution, and include screenshots for visible UI changes.
- Mention any checks you ran and any known limitations.

By submitting a contribution, you agree that it may be distributed under the project's
[GNU General Public License v3.0 only](./LICENSE.md).
