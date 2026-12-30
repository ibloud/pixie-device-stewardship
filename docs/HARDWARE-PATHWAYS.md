# PIXIE hardware pathways

Checked October 4, 2026. Guidance, not a compatibility certification or installer.

This is the shared hardware reference for Device Stewardship, Creator OS, and Holdings. Their implementations remain separate. A working browser route is the first option; replacing an operating system is never a prerequisite to try PIXIE.

## Equipment reuse is the goal

Owner-confirmed direction, 15 November 2026: Device Stewardship evaluates legacy
equipment for continued useful service. Prefer safe repair, reuse, refurbishment
and supported alternative systems over unnecessary purchases or disposal. Age
alone is not a purchase recommendation. Preserve security updates, repairability,
accessibility, privacy and recoverable backups; a reused device still has to meet
the task's actual requirements. Unsupported modifications are not a privacy fix.

Creators do not need to own their producer's equipment. iPad/iPhone GarageBand
and a producer's Logic-on-Mac workflow are distinct roles. Reuse the existing
platform tables below; this alignment creates no new operating-system work.

A browser demo or CI pass verifies only that recorded demo behavior, not a device,
DAW, connector, maintained ROM or full alternate-system compatibility. Existing
privacy issues #28–#30 retain the integration, retention and device-test gates.

## Start with the task

Record the exact model (not a serial number), processor, OS/browser version, available memory/storage, battery condition, input/accessibility needs, and required peripherals. For music, distinguish audio recording from MIDI control and check adapter power and driver requirements. For games, test the actual controller and screen reader. Age alone does not establish obsolescence.

Choose among keeping, repairing, repurposing, transferring, and recycling. Before an OS change, verify a restorable backup, essential applications, peripherals, accessibility and recovery. A transfer or recycle decision needs a separate data-handling plan. PIXIE does not flash, wipe, repartition, buy or dispose of hardware.

## Device routes

| Device | First route | Alternative-system boundary |
|---|---|---|
| iPad / iPhone | Supported Safari, Files, local exports and available apps; GarageBand is an optional music route | No general supported Linux replacement. Jailbreaking alone does not establish Linux kernel or driver support. Asahi does not support iPads. |
| Intel Mac without T2 | Existing supported macOS/browser; repair or lightweight workflow | Compare a Linux live session with model-specific OCLP support. Verify Wi-Fi, graphics, sleep, audio and accessibility. Do not default to erasing macOS. |
| Intel Mac with T2 | Existing supported OS and browser | Use the t2linux model and feature documentation. These systems need additional drivers and boot configuration; generic PC instructions are insufficient. |
| Apple Silicon Mac | Supported macOS/browser | Consider Fedora Asahi Remix only after reviewing the exact chip/model and feature matrix. Keep internal macOS for installation and maintenance. Newer-series support changes; do not infer compatibility from the M-series name. |
| Android | Existing browser | PIXIE launcher/ROM remains a staged proposal. Check the separately maintained Android plan and official device support before any native build or flashing. |
| Other computers / Raspberry Pi | Supported browser and task-specific tools | Check current distribution/device documentation and accessible input/audio support. Sonic Pi can be a music-coding route on supported environments. |

## Personal devices and venue fleet — owner-directed design record (30 December 2026)

The four layers have different owners and acceptance criteria. Reuse the existing browser routes first. These are design assignments and procurement research, not physical devices acquired, tested firmware, a supported OS replacement or an operational network.

| Layer | Purpose and ownership | Current evidence | Next proof |
| --- | --- | --- | --- |
| Socialite (Grad Student) — standard LILYGO T-Embed, not CC1101 | Proposed player-owned handheld; clickable rotary dial for choosing fictional invitations, clues and reviewing consent. | Board selected, manufacturer shell files, Obsidian-inspired enclosure concept and budget in [Training PR #124](https://github.com/Loptr-Lab/training/pull/124). | Acquire one approved exact revision; measure controls, port, antenna and battery clearances, fit reversible case; compile and test narrow-purpose firmware. |
| Curator (PIXIE) — M5Stack Cardputer ADV | Proposed player-owned pocket console; physical keyboard for source notes and receipt review, removable storage for permitted local data. | Board selected, manufacturer structure files and concept in the same lesson. | Same one-pair fit/safety gate; local annotation, deliberate accept/decline and recovery. |
| Creator OS tablet/workstation | Owner-controlled larger creative workspace and accessible alternative; media, evidence, shared game state and settings. | [Browser pre-alpha](https://ibloud.github.io/pixie-creator-os/) supports local drafts, preview and explicit export/import; native shell scaffold only. | Keep existing iPad for evaluation; select repairable Linux-capable tablet only after exact model/driver, input, recovery and accessibility checks. A dedicated installation is a separate level-2 lesson. |
| Home services / personal data server | Owner-controlled private files, local game/session service and backup; optional AT Protocol identity and portable records through a PDS. | Stable PIXIE IDs and manual exports; [Creator OS architecture](https://github.com/ibloud/pixie-creator-os/blob/main/docs/architecture.md) describes separate storage adapters. | Local synthetic receipt exchange first; then authenticated access, separate data stores, backup/restore and explicitly authorized PDS interoperability. No connected PDS is claimed. |
| GerryLand venue fleet | Venue-operated temporary rental equipment for Land, Sand and Sea; virtual emulator is a separate experience. Distinct from personal Gods of Mayhem gear. | [Field equipment](https://mreazy.loptrlab.com/GERRYLAND-EQUIPMENT.html) and [Sand browser alpha](https://mreazy.loptrlab.com/GERRYLAND-PLAY.html#route); legacy Nokia/Sidekick research, not genuine handset tests. | Screen actual units, validate virtual and physical paths independently, with staff available for operations rather than as a substitute device, price total usable fleet, verify venue permissions and any radio/network requirements. Separate level-3 training. |

**First engineering acceptance:** one synthetic clue selected on the Socialite dial, reviewed before sharing, explicitly accepted or declined on the Curator device, annotated and reviewed on the tablet/browser. Test disconnected state, local pending state, replay-safe receipt ID, reconnect/retry with no duplicate, delete/forget, denied permission, and a larger-screen virtual path. Physical-only achievements require the specified physical device; virtual completion is not physical completion. No credentials, real contacts, live location, automatic publishing or external service integration in the first test. Only after measured results compare validated local Wi-Fi/BLE and, if actually necessary, authorized venue radio services. Staff may operate and maintain a relay but cannot provide a shared station that substitutes for a player's own rented, owned or gifted device. Native VoiceOver, assistive input and physical usability remain tester work.

**Budget and scope:** the dated [handheld lesson](https://github.com/Loptr-Lab/training/pull/124) estimates one DIY pair at $117–154 including 15% reserve, before labor/tax; five pairs $586–770 materials only. These are assumptions, not supplier quotes or an order. Price firmware, repair, testing and any support separately before purchase. Existing-device/paper mock exercise is free. Ownership must not require a subscription; released design files and build instructions should be appropriately licensed, with optional individually agreed guidance/custom builds and an export/recovery path. Actual manufacturing, safety, certification, warranty and commercial/license terms await separate review.

**Manufacturer sources:** [LILYGO T-Embed hardware/firmware and shell repository](https://github.com/Xinyuan-LilyGO/T-Embed), [M5Stack Cardputer ADV documentation](https://docs.m5stack.com/en/core/Cardputer-Adv), [iFixit Device Safety](https://www.ifixit.com/Info/Device_Safety). Do not assume a repair guide or enclosure fits a different revision. Keep manufacturer battery/charging protection intact; qualified fit and safety review before powering a modified enclosure.

The [Veiled Dominion architecture](https://github.com/Loptr-Lab/veiled-dominion-engine/blob/main/ARCHITECTURE_OVERVIEW.md) owns game-state validation; [GerryLand handoff](https://github.com/ibloud/ibloud-ivxx-story-lab/blob/main/assets/gerryland/dev-handoff.txt) owns venue operations. Neither inherits the other's game mechanics or data. The [ecosystem map](https://github.com/ibloud/ibloud.github.io/blob/main/docs/ECOSYSTEM_ARCHITECTURE.md) routes maintainers; this is the shared equipment reference. Owner concept: Dominique Devereaux; AI-assisted documentation.

## OCLP: correct the “memory only” description

OpenCore boot-time patching and OCLP post-install root patches are different. Root patches can modify files on disk and require lowered System Integrity Protection. Updates can require reapplying patches; automatic updates are not a guaranteed seamless path. The official model list controls eligibility, including model-specific exceptions. OCLP does not support Apple Silicon or PowerPC Macs.

Sources: [supported models](https://dortania.github.io/OpenCore-Legacy-Patcher/MODELS.html), [post-install patches and SIP](https://dortania.github.io/OpenCore-Legacy-Patcher/POST-INSTALL.html), [updates and FAQ](https://dortania.github.io/OpenCore-Legacy-Patcher/FAQ.html).

## Asahi and T2

Asahi's installer configures dual boot; its FAQ recommends retaining internal macOS. Supported features vary by model and generation. Read the current feature matrix instead of copying a fixed M1/M2-only statement or an installation command into PIXIE.

Sources: [Asahi feature support](https://asahilinux.org/docs/platform/feature-support/overview/), [Asahi FAQ](https://asahilinux.org/docs/project/faq/), [t2linux feature state](https://wiki.t2linux.org/state/).

## Repair and iPad advocacy

[iFixit's August 6, 2026 article](https://www.ifixit.com/News/118176/apple-could-give-obsolete-ipads-new-life-with-this-one-weird-trick) argues for unlocked bootloaders and repairable batteries to extend useful iPad life. Include it as a right-to-repair perspective, not proof that a daily-use Linux installation is available. Boot access, driver support and battery repair are separate barriers.

Use the current project documentation for experiments; do not present mobile Linux, an emulator, a jailbreak and a native OS install as equivalent.

## Evidence and maintenance

Hardware claims need exact model, OS/tool versions, test date, task, observed result and recovery notes. Label documentation as PROPOSED, implementation with missing device checks as UNVERIFIED, and only the actually tested capability as verified. Touch, VoiceOver, battery life and Cyber-G audio/MIDI must be tested on hardware before claiming support.

Link to this guide from related PIXIE hardware documents instead of duplicating compatibility tables. Recheck external support before recommending any installation; a last-checked date is not ongoing monitoring.

## Refurbished-phone proposal

See [the developer-review pilot analysis](REFURBISHED-PHONE-PILOT.md) for preinstalled PIXIE, maintained Android alternatives, AT authorization, Lifeline evidence and device/accessibility release gates. This is a proposal, not a supported-phone or malware-removal claim.


## Software validation of PIXIE privacy boundaries — 24 October 2026

**Purpose for technical reviewers.** Before testing refurbished phones or custom Android builds, we are verifying the smallest working PIXIE demonstration against consent, privacy, and recovery assumptions. The implementation and smoke tests are in [PIXIE Device Stewardship](https://github.com/ibloud/pixie-device-stewardship); the [Android plan](../ANDROID-IMPLEMENTATION.md), [privacy contract](../SAFETY-AND-PRIVACY.md), [source code](../demo-model.js), [smoke tests](../tests/privacy-boundaries.test.js), and [CI workflow](../.github/workflows/demo-ci.yml) provide the review trail. Implementation gaps are tracked in issues [#28](https://github.com/ibloud/pixie-device-stewardship/issues/28), [#29](https://github.com/ibloud/pixie-device-stewardship/issues/29), and [#30](https://github.com/ibloud/pixie-device-stewardship/issues/30).

### What the software checks actually cover

| Check | Executable evidence | Result / limitation |
|---|---|---|
| Baseline demo behavior | `tests/demo-model.test.js`: transcript opt-out, filenames, new-session reset | Existing GitHub workflow reported **PASS** on documentation PR head `d150814f`: [CI run](https://github.com/ibloud/pixie-device-stewardship/actions/runs/40148389375). This is the demo model only. |
| Opt-in and data carry-over | `tests/privacy-boundaries.test.js`: default no transcript; reset does not carry a private draft; no external action claimed | **PASS** — [GitHub Actions run 40148904654](https://github.com/ibloud/pixie-device-stewardship/actions/runs/40148904654). An assertion of local model behavior, not proof of storage deletion. |
| Provider-claim safety | New smoke test checks that selecting translation does not claim provider contact or audio processing | **PASS** — [GitHub Actions run 40148904654](https://github.com/ibloud/pixie-device-stewardship/actions/runs/40148904654). A simulated response is not a network-capture audit. |
| Filename sanitization | New smoke test rejects traversal and markup input across modeled scenarios | **PENDING CI result.** Does not test Android filesystem APIs. |
| Consent and revocation for live external connectors | No live test harness exists in the inspected demo | **NOT TESTED**; issue #29. |
| Retention, remote deletion and backups | No storage/service deletion implementation exists in the inspected demo | **NOT TESTED**; issue #28. |
| Android permissions, TalkBack, ROM and verified boot | No runnable Android artifact or device available in this repository | **NOT TESTED**; issue #30. |

**Execution boundary:** Repository checkout from the local container was blocked by unavailable DNS to GitHub. The new tests are committed to the existing branch and wired into the repository's GitHub Actions workflow, which supplies the runnable verification environment. The GitHub Actions workflow passed on commit `3fe5032e`, which includes the new smoke tests and test runner changes; the later documentation-only edit does not alter test code. A CI pass is not evidence that the full privacy design, real-device permission revocation, or firmware security is implemented.

### First hardware gate

Do not purchase or flash a device yet. First resolve the integration and retention acceptance criteria in #28 and #29 using synthetic fixtures and mock services. After a runnable launcher APK exists, test permission refusal, offline behavior, keyboard navigation and TalkBack on an Android emulator, then on a supported physical device. Record device model, OS/build and test artifacts with each result. Never claim verified privacy, malware removal, or accessibility certification from a documentation-only check.

## iFixit repair education and institutional research — 15 November 2026

Extend the existing iFixit right-to-repair reference above with
[Device Safety](https://www.ifixit.com/Info/Device_Safety),
[Electronics Skills](https://www.ifixit.com/Device/Electronics_Skills) and
[component diagrams](https://www.ifixit.com/Guide/Identifying+Major+Electronic+Components/27244).
A beginner can read diagrams and document an external model without opening or
powering the instrument. Match any guide to manufacturer/model/revision; no
synthesizer compatibility, firmware success or hardware recovery was tested.

Mains-powered circuitry, capacitors, CRTs, damaged batteries and unknown faults
require qualified professional assessment. Unplugging is not proof that stored
electrical energy is gone. Minors also need appropriate adult supervision; a
nontechnical adult is not a substitute for a qualified technician. No hazardous
repair, bypass, soldering or firmware procedure is supplied in this example.

[Training’s existing maker route](https://loptr-lab.github.io/training/tracks/maker-game-systems.html#repair-literacy)
contains the documentation-only activity.
[Made-Sick](https://made-sick.org/directory.html#resource-ifixit-repair-learning)
owns the dated external resource descriptions and community/EDU/partnership
pointers. Reference reading is free; parts, tools and supervision can cost money.
Community guidance does not certify a mentor, confirm a local event or enrol a
minor. EDU’s institutional terms do not establish this studio’s eligibility.

The prospective studio pilot is recorded under the
[existing consolidation coordination record](https://github.com/ibloud/ibloud.github.io/blob/main/docs/PIXIE_CONSOLIDATION.md#ifixit--prospective-studio-pilot-research-15-november-2026).
Its outreach gate remains CLOSED. No iFixit endorsement, grant, sponsorship or
affiliation with Loptr Lab is established. Sources were read November 15, 2026;
local events, physical device work and institutional acceptance remain unverified.
