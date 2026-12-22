# Field Note 013: An Artist Should Be a Node, Not a Tenant

**November 23, 2026**  
*Independent distribution, interoperability, and the infrastructure behind creative ownership.*

![Artist Node architecture: identity, catalog, media, distribution, and external APIs connected around an artist-owned home](assets/artist-node-architecture.svg)

An artist should be able to operate their own digital home—and connect to other systems without making those systems permanent dependencies.

That is the question behind our exploration of self-hosted music distribution, the AT Protocol, Personal Data Servers (PDS), and services such as [Mirlo](https://mirlo.space).

We are not proposing that every musician become a systems administrator. We are asking whether the infrastructure can be made modular enough that artists own their identity, catalog, media, storefront, and relationships while choosing which outside services help them reach listeners.

## The Artist Node

An Artist Node is a creator-controlled home for the parts of their digital operation that matter:

- Identity and domain
- Catalog, release metadata, credits, and artwork
- Audio masters and authorized delivery formats
- Storefront and distribution endpoints
- Audience relationships, mailing-list exports, and consent records
- Commerce integrations
- A documented API for other services

The artist could connect a music-discovery service, social network, payment processor, label workflow, or player through APIs and standards. Those connections should be optional, replaceable, and transparent.

## The PDS is a foundation—not the whole distribution stack

Our PDS investigation is about identity, repository ownership, portability, and participation in the Atmosphere. A PDS can support identity-linked records and blobs, but we should not assume it is the best place to serve an entire music catalog or large media files.

The artist's identity and catalog references could live in protocol-compatible records while the actual audio is delivered through artist-controlled storage, object storage, a distribution service, or a CDN. The system should make those boundaries clear and allow the artist to change providers.

**A portable identity. A catalog that can be read. Media that can be delivered. Services that can be replaced.**

## Mirlo as a point of investigation

[Mirlo](https://mirlo.space) is one of the existing projects worth studying rather than rebuilding by default. Its open-source music platform and catalog/API approaches offer a possible distribution component for an Artist Node.

We are interested in what an independent artist can actually operate today, what self-hosting requires, how catalog discovery and authorized streaming work across systems, and where the practical limits are.

This is research, not an endorsement or an assumption that Mirlo is the answer. A service should be evaluated on the artist's needs, operating costs, accessibility, interoperability, ownership, and exit path.

## The timing is practical

The final announced [Bandcamp Friday of 2026](https://daily.bandcamp.com/features/bandcamp-fridays) is **Friday, December 4**. These moments make the economics and infrastructure of independent distribution visible: artists and labels prepare releases, listeners decide where to spend, and the platforms involved shape the transaction.

We are not arguing that artists should abandon services that currently work for them. We are asking what the next step toward independence could look like—whether that is a self-hosted catalog, an API bridge, a different storefront, a shared infrastructure arrangement, or a combination.

## The case study, not the sales pitch

Loptr Lab can provide a working case study. We have a real creative ecosystem, an evolving set of requirements, and an interest in learning by deploying. We can test what is useful, document what is difficult, and evaluate costs and terms against our actual capacity.

Our strength may be in identifying the need, bringing a practical use case, and finding others who can make the missing pieces. We do not need to build everything ourselves to retain independence.

A partner or service should help us get what we need at a price and under terms we can afford. If it works, we can share the lessons. If it doesn't, our architecture should give us a way to change direction.

## December 9, 2026 update — Troubleshooting live audience access

Creative independence does not automatically guarantee access to a live performance. [Ren's official Wembley announcement](https://renmakesmerch.com/en-us/pages/live-shows) confirms that both the December 8 and 9 presales use AXS exclusively, and accessible tickets remain AXS-exclusive through general sale on December 11. Team Ren does not directly handle bookings. Fans have reported checkout interruptions and difficulties obtaining accessible tickets; those accounts warrant investigation, not a conclusion about the underlying cause or the number of affected purchases.

### Repair the immediate failure

Before the remaining sales, the artist's representatives could ask the promoter, venue and AXS for an incident review covering false-positive bot blocks, queue recovery, inventory reservations, single-seat purchases and payment reconciliation. Request an accessible human-assisted booking and appeal route, protection of unsold accessible allocations where feasible, and a public status update with clear ownership of support. A pause or revised release would require agreement with the responsible parties. Preserve existing confirmed bookings and avoid encouraging fans to repeatedly retry uncertain payments. Ren should not have to operate the ticketing system personally.

### The Secret Garden Party precedent

In July 2024, Ren [announced discounted day tickets and artist-subsidised weekend tickets](https://rezonatz.com/2024/07/18/ren-announces-secret-garden-party/) after listening to fans' financial and stamina concerns. The [festival's subsequent industry coverage](https://www.festivalinsights.com/2024/07/secret-garden-party-concludes-iconic-spectacle/) documented a successful two-hour performance and fans purchasing tickets for others. This is evidence of a collaborative intervention, not evidence that Ren owned the farm or controlled the entire festival infrastructure. The original large-weekend festival ended in its then-current form in 2024.

### Alternatives worth investigating, not announced shows

- **Alexandra Palace, London:** the Great Hall has a nominal standing capacity of 10,000. [DICE is its primary ticketing partner](https://www.alexandrapalace.com/blog/dice-announced-as-alexandra-palaces-primary-ticketing-partner/); its [accessible ticketing policy](https://www.alexandrapalace.com/visitor-information/ticketing/) describes venue assistance, accessible allocations and companion tickets. The standing layout and limited viewing platform must be assessed against this audience's requirements.
- **Grange Farm, Cambridgeshire:** a return to the Secret Garden Party site could build on an existing creative relationship. [Where It All Began](https://www.whereitallbeganfestival.org/the-site) is scheduled for June 18–20, 2027, with [Humanitix ticketing](https://events.humanitix.com/where-it-all-began-festival); [Foundations Festival](https://foundationsfest.co.uk/) is scheduled for September 10–12. These demonstrate alternative models, not confirmed venue availability or artist participation. Outdoor access, transport, weather, medical support and festival economics require independent assessment.
- **Stanmer Park, Brighton:** a homecoming event with a suitable promoter could build on the city's music community. A [15,000-capacity event was advertised there in September 2026](https://www.brightonandhovenews.org/2026/06/03/beyond-boundaries-one-day-brighton-festival-announces-full-line-up/). Capacity, licensing, accessible transport and ticketing arrangements would need to be negotiated.

These are candidates for an additional event or future contingency, not grounds for cancelling Wembley. Existing contracts, artist recovery needs, production and insurance costs, and verified accessible capacity govern feasibility.

### Make the ticketing service replaceable

For future events, negotiate artist-controlled event information and opt-in audience communications, a choice of ticketing partners, usable inventory and transaction reconciliation, transparent fees, privacy-preserving incident reporting, and a contractual human-assisted accessible booking route. Multiple sales channels must share reconciled inventory to prevent overselling. Test anti-bot false positives, payment recovery, assistive technology and international purchase flows before launch. Consider community-funded tickets and an authorized stream or recorded performance for fans unable to attend. AT Protocol can support portable publishing and discovery; it does not itself provide secure ticket issuance, payment processing or venue admission.

Play It Forward and the Road to Wembley experience remain independent of Ren's participation and concert admission. This is Loptr Lab's independent troubleshooting analysis, not a statement on behalf of Ren, the venue or any promoter. No alternative booking, partnership or connection between ticketing difficulties and unrelated account-security incidents is established.

## December 22, 2026 update — From page to play: the author-owned studio

The Artist Node principle also applies to writers. An author should be able to develop a book, cultivate their existing audience, and choose which screen, audio and interactive rights to license. The next step is a **proposed interoperability pilot**, not another writing platform.

[Book in a Box's origin story](https://scribemedia.com/our-origin) describes an interview-led writing service; [Wattpad WEBTOON Studios' Boot Camp announcement](https://about.webtoon.com/press-release/77) identifies a separate film-rights acquisition. [50 Ways' legal learning case](https://50ways.loptrlab.com/docs/battle-the-beast-legal-pathways.html#the-cost-of-an-unwritten-agreement) and [contest comparison](https://50ways.loptrlab.com/research/competition-entry-rights.html#from-fan-fiction-to-an-owned-production) teach why authors must retain contribution records, review prior publishing agreements, and distinguish public fandom from authority to adapt or distribute. Scribe's [current company history](https://scribemedia.com/is-scribe-media-the-same-company) also demonstrates why provider continuity, milestone delivery and author-controlled exports matter. No relationship with these companies is asserted.

### Offprint — a portable serial publication

[Offprint](https://offprint.app/) supports serial fiction and other independent writing, a free basic publishing plan, and author-linked public AT Protocol records. Its [terms](https://offprint.app/terms) (March 28, 2026) describe retained intellectual-property ownership and a service-operation license. Reader-funded monetization is on the roadmap; do not assume it is live. Contact via the verified [Offprint Bluesky account](https://bsky.app/profile/did:plc:pgjkomf37an4czloay5zeth6).

1. Confirm the author controls the exact chapter, media, and publishing rights; create or select an existing publication with the author's approved AT identity.
2. In the editor, draft one rights-cleared chapter or original excerpt. Add an explicit episode number, a Start Here link, and the canonical author-owned story URL. Link the original playable companion, not an unauthorized upload.
3. Preview, review source/credit and disclosure, then publish only on the author's approval. Invite an active choice to follow the story; do not require a purchase or consent to a future production.
4. Check visibility in Offprint and another compatible reader. Preserve the public document ID and source version, and retain an author-controlled copy. The test should still work for a reader who arrives after the first chapter.

### Leaflet — collaborative development and companion reading

The [Leaflet manual](https://about.leaflet.pub/) documents block-based pages, media, edit/view sharing, publications and portable subscriptions. Publication settings include previous/next navigation and visibility controls. Its [team](https://bsky.app/profile/did:plc:btxrwcaeyodrap5mnjw2fvmz) welcomes feedback at [contact@leaflet.pub](mailto:contact@leaflet.pub).

1. Create a small sample Leaflet using fictional, public-safe material. Use a view link for readers and an edit link only for authorized collaborators; a bearer edit link is not a confidential contract repository.
2. Use a linear reading page and a subpage for public-safe storyboard context, an authorized video link, or a branch map. Link to the existing Ink experience rather than duplicating the runtime.
3. For a public serial, connect the author's existing AT identity, start a publication or publish a standalone Leaflet, and preview the reading order, previous/next settings and captioned or text alternatives. Publish only with the author's approval.
4. Export or retain a copy of the approved source plus supporting files, then check cross-app discovery and recovery. The manual's longevity commitment describes export and recovery if the hosted product shuts down; verify current export behavior before relying on it.

### One shared test, not two competing platforms

Use [Standard.site](https://standard.site/docs/introduction/)'s publication, document and subscription metadata for discovery. The actual story, contract and approval records remain with their respective owners. Public [AT Protocol repositories](https://atproto.com/specs/repository) are not private storage: unpublished memoir interviews, contracts, private choices and sensitive learner data stay outside them. Deleting a public record cannot recall all copies. Existing Story Lab provides the [playable catalogue proof](https://mreazy.loptrlab.com/THE-LONG-GAME.html); 50 Ways provides the [author-owned training and financial test](https://50ways.loptrlab.com/research/competition-entry-rights.html#author-owned-development-and-audience-cultivation). No new schema or custom integration is required for a first link test.

For one rights-cleared original chapter and its companion, test five things: canonical author and publication attribution; deterministic chapter order and catch-up from a direct link; reader access without payment; accessible keyboard, readable text and a native VoiceOver tester's future check; and how a writer takes a copy and stops. Use the author's own existing YouTube channel only with permission, organize related videos in an editorially coherent series, compare returning viewers and retention to a documented baseline, and use aggregate opt-in feedback. Record actual labor, rights costs and cleared receipts in the existing waterfall rather than treating views or follows as revenue. No private record or manufactured engagement is needed.

### An optional commerce layer — Atmosphere Money

[Atmosphere Money](https://atmosphere.money/) describes creator tips, memberships and purchases through approved apps. Its [developer overview](https://atmosphere.money/developers) advertises test payments and app compensation; its [docs page](https://atmosphere.money/docs) still says closed beta. No existing Offprint or Leaflet integration, API access, or live checkout has been verified. A better-than-Wattpad experience is a hypothesis: authors can start with free serial reading, optional support and a separate opt-in paid edition or event, while adaptation rights stay separately negotiated. Readers need not pay to finish the free story.

Ask for one sandbox payment fixture only after the public reading-to-play handoff works: a fictional creator, an optional digital edition or tip, exact displayed charges and accepted allocation, a synthetic receipt, cancellation/refund test and reconciled net outcome. Under [ATM's current terms](https://atmosphere.money/terms) (effective December 12, 2026, v7), specific fee and gross allocation terms require acceptance; public revenue-agreement records can reveal exact relationships and allocations, financial details remain subject to separate privacy/processor rules, and a refund may add a correction rather than erase public records. The recipient remains responsible for applicable fulfillment, tax, refund and compliance obligations. ATM is a payment infrastructure layer, not escrow, rights clearance or a distribution contract. Keep payment and player-choice data separate, never publish payer identity without the required authorization, and avoid advance payment or fees for this prototype. Contact: [Atmosphere Money developer waitlist](https://atmosphere.money/waitlist/developers?source=footer) or [contact@atmosphere.money](mailto:contact@atmosphere.money). No signup, transaction, agreement or new spend has occurred.

**The proposed ask:** would either team review a free, public-safe chapter-to-playable-proof link and tell us whether their current publication and subscription workflows support it? We'd welcome a short conversation in the new year, without any expectation of a holiday response. No partnership, account creation, test, or outreach has been completed. Participation is voluntary and unpaid unless separately agreed. Legal issue spotting is educational, not legal advice or clearance. No provider's endorsement is claimed.

## Invitation to the people doing this already

Artists, independent distributors, open-source developers, self-hosters, and music platforms: we would welcome your perspective.

What are the real costs of operating independent distribution? Which parts are manageable today, and which still require a platform, a specialist, or a costly service? What interoperability exists in practice—not just in documentation? What would make a self-contained Artist Node useful rather than another burden?

We are especially interested in the realities behind the upcoming Bandcamp Friday: how artists prepare, where they send listeners, what they wish they owned or controlled, and what would make a portable, API-connected alternative genuinely useful.

**We are investigating—not announcing a product. The best next step may be a partnership, a pilot, an existing open-source project, or a case study that helps others make informed decisions.**

---

### Navigation

- [Atmosphere field guide](https://atmosphere.loptrlab.com/)
- [Field Notes archive](https://atmosphere.loptrlab.com/field-notes/)
- [Field Note 012 — Your Infrastructure Is a Business Decision](https://atmosphere.loptrlab.com/field-notes/your-infrastructure-is-a-business-decision/)

### Related research and source links

- [PDS Independence Kit source (GitHub)](https://github.com/ibloud/pixie-device-stewardship/tree/main/tools/atmosphere-guide/pds-kit)
- [Mirlo](https://mirlo.space)
- [Mirlo on Bluesky](https://bsky.app/profile/mirlo.space)

*No sponsorship, affiliate relationship, referral commission, or promotional obligation to Mirlo, Bandcamp, or any hosting provider. This is an independent field note documenting an ongoing investigation.*
