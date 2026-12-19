# Berea Case File

A mystery for two people sharing one iPhone. Both players can go in blind.

**Players should stop at this README.** Source files, tests, GitHub diffs, and development notes contain spoilers. Use the preparation screen to get ready and leave the case sealed until you're together.

## Third edition

The third edition combines a shorter opening, revised evidence and deductions, optional moments to compare theories, and hints that leave the actual solution behind a separate confirmation. Use **Compare** to read two documents together. Tap **Task** to fold the objective, **Answer** to jump back to the work area, and **File → Findings** for completed explanations. Drafts save automatically on the current device. Avoid playing in two windows at once.

This branch is a release candidate. The [published game](https://arutt99.github.io/BereaHunt/) follows the main branch. Check the edition printed in Setup after publication. The previous live edition does not show the new edition label.

## Prepare once after publication

1. Use Safari’s Share menu to add the game to the Home Screen. Use that icon for the download and for play.
2. Choose **Download for offline play**, or **Check again for updates** if already installed. Wait for **Ready offline**. Close completely and reopen after updating.
3. A fresh case should say **Edition 3.0.0**. An investigation already opened in edition 2 stays in its original edition. Only a confirmed restart will erase it and start the new version.
4. Download ahead of the outing. Maps and optional external links may need a connection. The game, assistance, and backup references work locally. Clearing site data removes local progress.

Allow 2½–3 hours with travel. This is a planning estimate. One walk can exceed a quarter mile round trip depending on where you park. Use the backup whenever access or conditions are unsuitable. Check for temporary restrictions near the actual date.

## Development

Node 20+, Python 3, and Playwright with Chromium for browser checks. No runtime server dependencies beyond static hosting. Test logs can contain spoilers.

- `npm run serve` serves the deployable site locally.
- `npm run build` compiles the current source in the v3 development directory and refreshes the complete offline inventory. Preserve the bundled edition 2 data for existing saves.
- `npm test` checks content, reasoning constraints, progression and persistence.
- `npm run playthrough` runs offline browser scenarios. Set CHROME_PATH to use an installed Chromium. Supplying a screenshot directory produces spoilers.
- `npm run test:recovery` uses a temporary local profile. Set PREVIOUS_SITE to a local copy of the baseline site directory to include the real update path.

See the current [readiness summary](docs/testing/edition-3.md) for coverage. Earlier numbered phase reports describe the releases on which those checks ran.
