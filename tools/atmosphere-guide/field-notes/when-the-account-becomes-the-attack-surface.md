# When the Account Becomes the Attack Surface

**December 9, 2026**  
*Digital sovereignty series · Two incidents, one question: can independent artists recover without losing their audience?*

## Two incidents within days

On December 6, 2026, Loptr Lab observed suspension notices for @made-sick.org on Bluesky and mu.social. On December 9, Bluesky Customer Support attributed the suspension to a compromised account and a protective intervention, separate from an earlier email-verification issue. Eurosky had confirmed it did not impose the suspension. The owner reports that access was restored and the password change completed through the authorized forgotten-password process. The [public Bluesky profile](https://bsky.app/profile/made-sick.org) again displayed the original handle and DID on December 9. This verifies public identity visibility, not a complete security audit.

Around December 8–9, community reports described suspected unauthorized cryptocurrency promotions on The Big Push’s Instagram and an earlier apparent compromise of a band member’s account. The [December 9 community discussion](https://www.reddit.com/r/ren/comments/1ygktn0/dak_who_manages_the_big_push_insta/) is preliminary evidence only: search-indexed excerpts were available, but the full thread and an official band statement were not independently accessible at publication review. The date of first unauthorized access, the technical cause and recovery status remain unconfirmed.

**December 9 follow-up:** [New community report](https://www.reddit.com/r/ren/comments/1ygnk7y/instagram_hack/). The December 9 follow-up reports continued suspicious direct messages attributed to the official Instagram account; the posted screenshot depicts a cryptocurrency casino promotion and purported withdrawal confirmation. This adds a reported audience-facing fraud risk, not proof that the account is still under unauthorized control, that anyone lost money, or that the earlier incidents share a cause. Official recovery and containment remain unverified.

The timing is concerning in the context of Ren’s growing audience and the anticipation surrounding Wembley. Made-Sick is an independent creator-discovery project, not an official Ren or Big Push account or representative. A coincidence deserves recording; it is not evidence of a coordinated campaign. Opportunistic credential theft, shared tooling, targeted phishing and unrelated attacks are all plausible categories of explanation, not findings in these cases. No evidence identifies a common attacker, shared vulnerability or individual responsible. Neither incident should be used to mobilize fans against a suspected person.

## Security is part of creative independence

An artist’s account can be a distribution channel, an archive, a contact point and a source of income. An account takeover can turn the trust earned through years of creative work into a vehicle for fraud. A protective suspension can prevent further damage but also interrupt legitimate communication. Both risks matter, especially near a major release or performance.

On December 9 our account was recoverable, but the distinction between a hosting provider and a downstream moderation service created uncertainty over who should handle credentials, verify ownership and restore visibility. The lesson is not that decentralization failed or that centralized platforms alone are insecure. It is that recovery needs to work across institutional boundaries as reliably as publishing does.

## Meta’s accountability obligations

The FTC’s [2019 Facebook settlement](https://www.ftc.gov/news-events/news/press-releases/2019/07/ftc-imposes-5-billion-penalty-sweeping-new-privacy-restrictions-facebook) imposed a $5 billion penalty and privacy obligations that include Instagram. In [United States v. Facebook, Inc., No. 1:19-cv-02184-TJK](https://law.justia.com/cases/federal/district-courts/district-of-columbia/dcdce/1%3A2019cv02184/209448/34/), the court approved the settlement on April 23, 2020. These obligations include documented safeguards, oversight and independent assessment. A compromised account does not by itself establish breach of the order or negligence.

On December 3, 2026, the [Privacy Commissioner of Canada](https://www.priv.gc.ca/en/opc-news/news-and-announcements/2026/nr-c_261203/) announced further account-recovery and appeal commitments from Meta. The investigation followed complaints about inaccessible or unclear support; the regulator reported more than 300 complaints despite earlier measures. The commitments include clearer recovery paths, appeal status tracking and timely decisions on disabled-account appeals for Canadian users. The investigation remains open. These are jurisdiction-specific commitments, not a guaranteed remedy for every artist worldwide.

We should ask Meta and every other provider to demonstrate effective security controls and usable recovery processes. We are not making a legal finding about either incident.

## What the Atmosphere must get right

The [AT Protocol account specification](https://atproto.com/specs/account) separates identity, PDS hosting, downstream redistribution and moderation. Network services may report different account states; status is not globally self-certifying. A DID can remain stable while visibility changes, and portable records do not eliminate the possibility of credential compromise. The [account recovery guide](https://atproto.com/guides/account-recovery) and [migration guide](https://atproto.com/guides/account-migration) describe existing mechanisms and limitations. Recovery should use authorized procedures, not migration to evade an active protective restriction.

We propose the following requirements for providers and independent applications, building on the existing Atmosphere Independence Kit and identity example. These are review criteria, not features we claim are deployed.

- Prevention: offer strong, accessible authentication, phishing-resistant factors where supported, separate delegated roles, least-privilege app permissions, and secure recovery email and domain control. Avoid shared master passwords. Give account owners a clear inventory and revocation path for sessions and app credentials.
- Containment: identify the affected layer, stop unauthorized access, and preserve evidence privately. Clearly distinguish protective security holds, policy enforcement and synchronization failures. Do not republish scam links or assume that deleting the account is necessary.
- Coordinated recovery: provide a named responsible service, a private case reference, a secure ownership-verification path, and an accessible human escalation option. Let the PDS and downstream services coordinate without requesting passwords, codes or private keys in correspondence. Validate session invalidation, recovery credential handling and account-state convergence after authorized restoration.
- Trustworthy status: use existing public identity and repository-status diagnostics where supported, with source, observation time and explicit unknown states. Respect non-active accounts and each service’s policies; never treat a public profile or relay observation as proof of account ownership or complete security.
- Continuity: maintain an artist-controlled website and verified alternate contact route before an incident. Rehearse permitted record exports and recovery with disposable data; do not expose private messages or secrets in public backups. Verify links independently and retain attribution, consent and deletion boundaries.
- Accountability: publish aggregate time-to-acknowledgment, recovery and appeal outcomes, accessible recovery test results and remediation summaries where safe. Maintain a private coordinated vulnerability-disclosure route. Avoid an unconsented public incident registry or a new central authority.

## What we can do for independent music now

Fans should use trusted artist websites and verified alternate announcements, avoid unexpected requests for money or credentials, and follow the affected artist’s own guidance. Report individual fraudulent content through the appropriate platform process rather than organizing mass reports against an artist’s account. Affected owners can use [Instagram’s official hacked-account recovery page](https://www.instagram.com/hacked/).

A recovery process must address audience exposure as well as account access: where authorized and technically possible, invalidate unauthorized sessions, revoke suspicious app access, investigate outbound messages, and warn recipients through independently verified channels. Do not respond to suspicious messages, open their links, send money or disclose credentials. Preserve evidence privately, report suspicious messages individually, and contact the relevant payment provider promptly if money was transferred. An accessible, time-stamped incident status should distinguish account recovery from confirmed containment; avoid publishing scam destinations or private recipient details.

Through Made-Sick, Play It Forward and our Atmosphere research, Loptr Lab can help creators discover independent publishing options, develop a recovery checklist and retain trusted destinations for event information. Our independent Wembley-related work must remain available without Ren’s involvement and must not imply that we administer his accounts, ticketing or recovery. No private access, security testing against third-party accounts or outreach on behalf of the band is authorized by this article.

The appropriate response to suspicious timing is evidence preservation and responsible cooperation, not public attribution. Where incidents may be related, affected owners and their providers can compare relevant indicators and timelines privately, with consent. No such comparison has yet established a connection here.

**An artist should not lose the ability to reach their audience because one account becomes unavailable. Recovery is a public-interest design requirement, not a premium privilege.**

## Evidence and review status

Made-Sick: provider explanation summarized with owner authorization; recovery is self-reported, public identity independently observed December 9. Private correspondence and credentials are excluded. Current PDS/relay status, mu.social visibility, the compromise mechanism and session invalidation remain unverified. Provider security review is open.

The Big Push: preliminary community reports dated December 9, including a follow-up with a screenshot of reported suspicious direct messages; no independently accessible official confirmation, verified financial loss, confirmed containment or established attribution. Regulatory statements and AT Protocol documentation are linked above; no settlement breach, confirmed vulnerability or coordinated attack is asserted. The proposed controls are not an implemented security service.

Related reading: [When the Gatekeeper Sells the Key](/field-notes/when-the-gatekeeper-sells-the-key/) · [An Artist Should Be a Node, Not a Tenant](/field-notes/an-artist-should-be-a-node-not-a-tenant/) · [Beyond the Personal Data Server](/field-notes/beyond-the-personal-data-server/) · [Field guide](/) · [Field Notes archive](/field-notes/).
