# Repository instruction entry — ibloud/pixie-device-stewardship

Scope: this repository. Local-first, reversible device/file-stewardship research and consent-controlled demonstrations.

Before work, explicitly read the [shared ecosystem instructions](https://github.com/ibloud/ibloud.github.io/blob/main/docs/ECOSYSTEM_INSTRUCTIONS.md)
(or `docs/ECOSYSTEM_INSTRUCTIONS.md` in a locally available `ibloud/ibloud.github.io` checkout),
then the local sources below and any applicable nested `AGENTS.md`.
A link does not automatically load or inherit instructions. The shared file was merged through portfolio PR #59; read the current main version. If unavailable,
identify the gap and stop only work dependent on it; do not fabricate its contents.
Local security, privacy, canon, license, tests and release authority remain local.

## Local essentials and sources

No covert monitoring, raw keystroke collection, diagnosis/capacity inference, silent file changes or identifiable model training. Keep pause, denial, revocation and recovery paths. Governance requires an approving review and resolved conversations; do not weaken it. Hardware/health/connector claims require their own evidence.

Read: [README.md](README.md), [CONTRIBUTING.md](CONTRIBUTING.md), [GOVERNANCE.md](GOVERNANCE.md), [SECURITY.md](SECURITY.md), [SAFETY-AND-PRIVACY.md](SAFETY-AND-PRIVACY.md).
Inspect existing changes, open issues/PRs and unpublished work before creating a duplicate.
Use the current contribution entry in README and the local contribution policy where present;
record ideas as proposals, not automatic assignments. Identify exact source conflicts and
preserve behavior; do not invent precedence or relax a hold.

## Existing work

Merged [tool discovery PR #36](https://github.com/ibloud/pixie-device-stewardship/pull/36), mail repair #35 and privacy issues #28–#30 are separate; no connector activation here.

## Atmosphere stylesheet ownership

- [`tools/atmosphere-guide/src/guide.css`](tools/atmosphere-guide/src/guide.css) is the single maintained stylesheet for the Atmosphere homepage, Field Notes index and articles. The build writes `dist/client/assets/atmosphere.css`; never edit or commit that generated copy, add page-specific CSS files, or put styles in page markup.
- Use [Atmosphere’s design notes](docs/atmosphere/README.md) and the [Loptr Lab Design Bible](https://github.com/Loptr-Lab/veiled-dominion-engine/blob/main/docs/design/DESIGN_BIBLE.md) for brand guidance. Preserve Atmosphere’s existing theme, typography, focus styles, gutters, and intentional text measures such as the homepage hero. Field Notes paragraphs and list items fill their assigned article or list column; do not add a second width cap.
- For stylesheet or layout changes, run the publication build and `npm run test:layout` in `tools/atmosphere-guide`. Record rendered phone, tablet and desktop checks before approval. Physical iPad/Safari/VoiceOver acceptance stays with testers. After an approved release, verify the live asset and public source version separately. Do not bypass review or the existing GitHub Pages workflow.

## Checks and release boundary

Commands confirmed in local scripts/configuration (not a claim of current passing results):

- `node --check demo.js`
- `node --check demo-model.js`
- `node --check display-preferences.js`
- `node --test tests/*.test.js`

Demo CI is configured; production and review destinations unverified.
No merge, deploy, release, DNS, authentication or infrastructure change is authorized
by this instruction structure. Preserve existing palettes, symbols, stylesheet ownership,
privacy and governance gates. Report committed documentation, checks, previews, merged
source and observed live behavior separately. Automated checks do not establish physical
iPad/Safari/VoiceOver acceptance. MCP tools do not automatically discover or enforce this file.

No nested AGENTS.md was found in the inspected revision; add one only for materially different directory requirements.
