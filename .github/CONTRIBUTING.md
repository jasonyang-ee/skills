# Contributing

Personal skills repo. Contributions PR are generally not accepted. Issue reports are welcome.

## AI Coding

This project is highly intergrated to spec driven development. Please use `npx --allow-git=all github:jasonyang-ee/skills` to install the skills for better SDD workflow. AGENTS.md file defines all skills use case.

## Releasing

`./release.sh` bumps the version, commits, tags, and pushes. The tag starts `.github/workflows/release.yml`, which re-runs the tests, creates the GitHub Release, and then publishes the package to npm.

The npm step uses npm trusted publishing: the workflow proves its identity to npm with a short-lived token, so no npm token is stored in this repository. It needs a one-time setup on npmjs.com, in this order:

1. Create the package once by hand, because the trusted publishing setting lives on an existing package's page: `npm login`, then `npm publish` from a clean checkout.
2. On npmjs.com open the package, then Settings, then Trusted publishing, and add a GitHub Actions publisher: user `jasonyang-ee`, repository `skills`, workflow filename `release.yml` (filename only, with the extension), no environment. Under allowed actions, allow `npm publish`; new publishers otherwise only allow staged publishing.
3. Cut a release within 2 days. npm expires a new trusted publisher that has not published successfully by then.
4. Once a release has published from the workflow, set the package's Publishing access to "Require two-factor authentication and disallow tokens".

The fields are case-sensitive and npm does not check them when you save; a mistake only shows up as a failed publish step. Re-running a release whose version is already on npm skips the publish step instead of failing.