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
