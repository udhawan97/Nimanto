<p align="center">
  <img src="apps/web/public/assets/emblem-animated.svg" alt="The Nimanto fold lotus: five brass-edged petals opening around an emerald seed" width="168">
</p>

<h1 align="center">Nimanto</h1>

<p align="center"><strong>Current source identity: 0.10.2-dev.0 (unreleased)</strong></p>

<p align="center"><strong>Nimanto v0.10.1 is source-distributed.</strong><br>
Use the exact tag and published inventories to verify this local-beta release.</p>

<p align="center"><strong>Evidence first. Applications second.</strong></p>

<p align="center">
  A private, local-first job-search workbench for H-1B professionals.<br>
  Build one confirmed career record, discover source-preserving roles from your<br>
  own profile, see exactly why each one is shown, and approve every handoff.
</p>

<p align="center">
  <a href="https://github.com/udhawan97/Nimanto/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/udhawan97/Nimanto/ci.yml?branch=main&style=flat-square&label=CI&labelColor=0A0908&color=63B69B" alt="CI status"></a>
  <a href="https://github.com/udhawan97/Nimanto/releases/latest"><img src="https://img.shields.io/github/v/release/udhawan97/Nimanto?style=flat-square&label=beta&labelColor=0A0908&color=B8935A" alt="Latest beta release"></a>
  <img src="https://img.shields.io/badge/runtime-Node_24-0A0908?style=flat-square&logo=nodedotjs&logoColor=B8935A" alt="Node.js 24">
  <img src="https://img.shields.io/badge/web-Next.js_16-0A0908?style=flat-square&logo=nextdotjs&logoColor=D5CCB9" alt="Next.js 16">
  <img src="https://img.shields.io/badge/API-Fastify_5-0A0908?style=flat-square&logo=fastify&logoColor=D5CCB9" alt="Fastify 5">
  <img src="https://img.shields.io/badge/data-PGlite-0A0908?style=flat-square&logo=postgresql&logoColor=B8935A" alt="PGlite Postgres">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-Apache--2.0-0A0908?style=flat-square&color=8B8175" alt="Apache 2.0 license"></a>
</p>

<p align="center">
  <a href="https://udhawan97.github.io/Nimanto/"><strong>Website</strong></a>
  ·
  <a href="#run-it"><strong>Run it</strong></a>
  ·
  <a href="https://github.com/udhawan97/Nimanto/releases/latest"><strong>Release &amp; checksums</strong></a>
  ·
  <a href="#what-it-actually-does"><strong>What it does</strong></a>
  ·
  <a href="docs/releases/v0.10.1.md"><strong>v0.10.1 notes</strong></a>
  ·
  <a href="docs/planning/product-contract.md"><strong>Product contract</strong></a>
</p>

<p align="center">
  <img src="docs/assets/nimanto-workbench.png" alt="A synthetic Nimanto Applications workbench with an action-first pipeline, candidate follow-up dates, and Record outcome controls" width="1100">
</p>

---

## The short version

A job search turns into a pile of resumes, saved roles, sponsorship rumours and
half-finished forms. Nimanto gives that work one inspectable path:

1. **Import** career evidence. Every extracted claim starts **pending**.
2. **Confirm** the claims you can actually support, and save your exact
   work-authorization wording.
3. **Approve discovery inputs** for titles, skills, locations, work modes,
   compensation, freshness, and sources. Résumé evidence is never silently
   converted into a search preference.
4. **Discover or add a role** by hand—with an in-tab draft that survives section
   changes—or refresh an allowlisted Greenhouse, Lever or Ashby board. Every
   recommendation can replay the exact matched, excluded, and unresolved inputs.
5. **Match** deterministically, and read the requirement-by-requirement result:
   what is supported, what is missing, what blocks you, the exact stored basis
   for the separate evidence-source ordinal, and how two current roles differ
   on the same literal fields.
6. **Track** the application from a searchable board or table, set a literal
   follow-up date, search private notes and recorded outcomes, sort the working
   view, export a focused local CSV or calendar file, and use one candidate-owned
   career ledger for activities, interview rounds, people, reusable answers,
   saved reviews, descriptive timing observations, and offer terms.
7. **Compose and generate**: choose and order up to eight confirmed claims from
   the Application's exact Profile Version, inspect how they map to its current
   Match, then generate JSON, plain text, and paired modern and ATS-safe
   DOCX/PDF. Identical frozen inputs reproduce the same canonical packet hash.
8. **Inspect** an Application Dossier with its current role, Match, packet,
   assurance, candidate ledger, and retained history; compare literal stored
   values without inventing causality.
9. **Approve** — assurance, then the packet, then the exact action, then a runtime
   switch that resets itself off.
10. **Record an external submission** only after you perform it. Capture the
    channel, destination, time, and exact packet formats used—or explicitly say
    the materials were not captured. Nimanto never calls that record a receipt.

Nimanto is a **candidate tool**. It does not screen you for employers, estimate
your hiring odds, give legal advice, or promise that a company sponsors transfers
today.

## New in v0.10.1

- **Bounded role-text processing.** HTML-backed role imports use a parser to
  extract text, and location-preference parsing avoids repeated scans over long
  whitespace. Provider-declared plain text stays literal.
- **Safer local file boundaries.** Artifact reads and local outbox writes
  validate path components before accessing files. Reviewed URL intake also
  rejects additional special-use addresses and preserves the reviewed DNS
  address family through the connection.
- **Current dependency and release evidence.** Production and development
  dependencies are refreshed, with exact-version inventories and checksums.
  Pull-request CodeQL now scans the complete candidate so unchanged findings
  remain visible for review. See the [security maintenance notes](docs/releases/v0.10.1.md).

### Workflow features carried forward from v0.10.0

- **Local recovery rehearsal.** `pnpm recovery:drill` checks a stopped synthetic
  database copy, all six packet artifacts, tenant isolation, approval reset,
  interrupted actions, and deletion recovery. It uses temporary data and prints
  a versioned result. Restoring backups from before a deletion still requires
  external suppression, which is not implemented. See the
  [recovery plan](docs/planning/local-recovery-readiness.md).
- **Match Evidence Lens.** New Match Publications store the exact supported,
  source-linked, and candidate-attested-only requirement counts behind their
  Evidence Strength ordinal plus `evidence_strength_unweighted_v1`. Role
  discovery and Application Dossiers show that basis beside coverage and the
  fit rule. Historical runs retain their stored ordinal without inventing a
  missing basis. The source mix remains explicitly unweighted, cannot change
  the fit band, and is never presented as a hiring or immigration probability.
- **Application Dossiers.** Each tracked Application opens one read-only case
  file joining only its current role and Match, exact Packet composition
  bindings and assurance history, candidate-authored ledger records, external
  actions, and immutable Submission Records. The dossier does not reconstruct
  an employer timeline or claim that an employer received anything.
- **Candidate-selected packet composition.** Packet creation now requires an
  explicit ordered selection of one to eight confirmed claims from the exact
  Profile Version bound to the Application and a current published Match. The
  stored `packet_v2` composition binds the Profile, Match input/artifact hashes,
  role content hash, and evidence order; canonical hashes omit wall-clock time
  so identical frozen inputs reproduce identically.
- **Append-only Submission Records.** Moving an Application to **Submitted
  externally** records the candidate's channel, destination, time, and either
  the exact current approved packet formats used or an explicit “materials not
  captured” decision. Packet-backed records revalidate current Profile, Match,
  role, evidence, manifest, and packet hashes in the same tenant transaction.
  Later packets and status changes cannot rewrite historical records.
- **One integrated career ledger.** Applications now retain typed candidate
  activities, structured interview rounds, a manual contact/referral ledger,
  and versioned candidate-authored answer blocks linked to confirmed evidence.
  Nothing scrapes a social network, contacts anyone, or inserts an answer into
  an employer form.
- **Saved review views with explicit watermarks.** A candidate can name the
  current Application lens, reopen it, and see which matching Application or
  current Role records, or application-owned ledger records, have a newer stored
  timestamp than the last explicit “Mark reviewed” action. Opening a view never
  marks it reviewed.
- **Descriptive process observations.** Immutable Application status events
  support median elapsed-time observations with their sample sizes. The ledger
  also shows literal activity, interview, and offer counts; it does not compute
  conversion rates, benchmarks, causal explanations, or hiring probabilities.
- **Candidate-entered offer comparison.** Literal base, bonus, equity, benefits,
  dates, work mode, notes, and decision status stay local, exported, and
  tenant-deletable. Nimanto does not value equity or provide legal, tax,
  immigration, negotiation, or financial advice.
- Schema version 13 adds the tenant-owned career-ledger tables and backfills one
  clearly labeled current-status migration marker for existing Applications.
  Schema version 14 adds tenant-owned immutable Submission Records. Inspection
  export v10 includes the full answer revision history, every new record, and
  the inspectable Evidence Strength basis for new Match Publications;
  workspace deletion cascades through the same tenant boundary. Schema version
  15 adds idempotent manual-role operation records, answer-block prompt/topic
  provenance, legacy manual-role identity review, and corrected migration-marker
  observation times.

## Previously in v0.9.0

- **One candidate-approved discovery contract.** Choose role families, titles,
  literal seniority/industry/skill terms, physical and remote-eligible areas,
  commute/relocation preferences, work modes, posted-compensation floor,
  observation age, authorization-review date, and enabled sources. The profile
  links to an exact saved Evidence Profile; résumé evidence is never silently
  converted into a search preference. Every shown role can replay the exact
  matched and unresolved inputs behind its inclusion; outside-recommendation
  roles remain searchable with their exclusion reasons.
- **Source-qualified posting freshness.** Source runs, normalized observations,
  availability, and verification attempts are stored separately. One complete
  source-list miss means `possibly_closed`; only a second complete miss at least
  six hours later means `closed`. Failed and partial runs cannot close roles.
- **Inspectable role provenance.** Each Role can open a normalized provenance
  card that keeps source-posted, source-updated, observed, and local-update times
  distinct; links the latest immutable verification and exact source run; and
  exposes source policy, retention, and bounded integrity hashes. Raw provider
  bodies remain excluded.
- **Remote and non-remote are evidence-backed filters.** Canonical remote,
  hybrid, on-site, unknown, and conflicting modes retain their source field,
  observed time, confidence, and structured locations.
- **Aggregation without source erasure.** Exact-field company/title/location clusters
  show each source variant and its own link and verification label. The current
  source registry enables Greenhouse, Lever, and Ashby; the SmartRecruiters
  adapter and broader licensed/partner candidates remain gated. Restricted job
  boards are not scraped.
- **Fail-closed employer links.** Adapter-owned HTTPS targets and exact recognized
  Greenhouse, Lever, or Ashby paths can open from a Role card through
  `ats_routing_v1`. Candidate-entered tracking parameters are excluded from the
  derived ATS target. A separate candidate-requested recheck uses an exact
  Greenhouse or Lever detail read, or Ashby's complete employer board, and
  records blocked/not-found evidence without applying or following redirects.
  SmartRecruiters and discovery-feed redirect routing stay gated until the
  affected source rights are approved.
- **H-1B context stays honest.** A role-card ledger separates exact current
  posting wording, current employer-authored policy, and historical government
  evidence. Exact-quote acknowledgement is bound to one Role snapshot and stays
  warning-only; historical records never become current-role sponsorship proof.
  A tenant-local employer registry records exact, candidate-reviewed aliases and
  their source snapshots. Shared aliases remain ambiguous, and a measured
  resolver can activate only when its review binds the exact registry checksum.

- **Role discovery has one coherent projection.** A dedicated pure module owns
  the snapshot joins, profile replay, recommendation membership, filters,
  explanation-preserving grouping, representative ordering, comparisons, suggestions,
  and counts. The workbench receives render-ready groups while retaining focus,
  browser state, and candidate actions; no API, persistence, provider, ranking,
  or external-action authority was added.

## Previously in v0.8.0

- **Find the evidence you mean.** Evidence vault search covers literal claim,
  source-name, and locator text, and combines with type, decision, and source
  filters. The controls are tab-local and never change an evidence decision.
- **Compare two roles on shared facts.** Role discovery can place exactly two
  current roles in one neutral folio with literal role fields and each role's
  latest stored Match Publication. It exposes coverage, unmet requirements,
  blockers, compensation, and benefits without ranking either role.
- **Work the Application view you need.** Search covers role, company, private
  note, and candidate-reported outcome text. Status, role-source, and follow-up
  filters combine with stored-order, creation-time, follow-up-date, and role
  sorting without changing records or funnel counts.
- **Keep candidate decisions beside the work.** Roles can be archived or
  restored without rewriting source data. Applications retain a literal
  timeline of candidate-reported outcomes and private notes, while follow-up
  dates remain candidate-set records rather than notifications or inferred
  employer events.
- **Take the focused view with you.** Active follow-up dates export as a local
  calendar file. The currently shown Applications export as a spreadsheet-safe
  CSV containing literal tracker fields and note/outcome counts while excluding
  the private text bodies; the complete JSON inspection export remains separate.
- **The next action is easier to see.** Overview, Evidence, Match, and
  Applications surfaces now put the candidate's immediate task before secondary
  explanation, while destructive or consequential decisions keep their explicit
  confirmation gates.

### Architecture and data carried with this release

- Schema version 7 adds tenant-scoped Role dispositions and private Application
  notes without rewriting source Roles or candidate-reported outcomes.
- Evidence filtering, two-Role comparison, Application working-view derivation,
  calendar generation, and CSV generation remain pure client-side seams. They
  add no provider, background job, hosted backend, or external-action authority.

## Previously in v0.7.0

- **Applications now has one tab-local workbench state model.** Board/table
  display, Review filters, cohort inputs, candidate-reported outcomes, and
  follow-up drafts share one identity-bounded reducer. Switching sections still
  preserves drafts, while reload, sign-out, deletion, and identity replacement
  still clear them. A delayed save clears only the exact submitted snapshot, so
  it cannot erase newer typing.
- **Dashboard assembly now has one coherent read boundary.** The API builds the
  candidate dashboard inside one database transaction, while persistence keeps
  ownership of exact latest-record selection. The `personalFunnel` aggregate is
  counts-only; Application records retain their literal candidate-reported
  outcome histories. The read module does not infer causality or hiring
  probability.
- **Follow-up behavior now has one pure policy.** Strict date parsing, legal
  changes, inactive withdrawn records, and candidate-local due-day evaluation
  use the same domain rule in the API, persistence, and workbench. A follow-up
  date remains a record only: no notification, employer contact, inferred
  response, or status transition.
- **Schema changes now run as ordered, recorded migrations.** Fresh databases
  start at the current schema; older databases advance one committed version at
  a time. Version 6 transactionally backfills legacy Packet and Action Intent
  hashes, records completion only after commit, and rejects databases created by
  a newer Nimanto runtime. Startup still transactionally replays idempotent base
  and tenant-trigger definitions so incomplete local-beta fixtures can recover;
  only missing versions run one-time schema or data mutations.

### Product work carried forward from v0.6.0

- **Set a candidate-controlled follow-up date on any active application.** The
  board and table show the same literal date, and due dates appear in Review
  ahead of the existing 336-hour activity fallback. Withdrawing an application
  retains its saved date visibly but makes it inactive.

### Reliability work carried forward from v0.5.5

- **The local API uses [Fastify 5.12.8](https://github.com/fastify/fastify/releases/tag/v5.12.8).**
  The locked production graph retains the upstream security-maintenance patch
  introduced in v0.5.5.

- **Work in progress stays with the signed-in tab.** Evidence fields, role
  search and filters, manual roles, action details, outcome notes, application
  views, review queues, and cohort inputs survive workbench section changes.
  Reload, sign-out, deletion, or an identity change still clears private drafts.
- **Slow saves cannot erase newer typing.** Evidence, role, action, and outcome
  commits clear only the exact submitted snapshot; text entered while a request
  is in flight remains in the form.
- **Every mutation belongs to one exact session.** The browser sends the
  session generation it loaded, and the API rejects a missing or stale identity
  before a handler can write. On identity loss, old workspace content is removed
  before the replacement workspace is fetched.
- **An action must use the current packet.** Creation, approval, and execution
  recheck packet currentness under the same tenant lock used by packet
  generation. A monotonic packet sequence makes “current” exact even when
  timestamps tie; a historical approved packet cannot produce an external
  effect after a newer packet exists.
- **Narrow screens keep long evidence readable.** Long candidate/source values
  wrap instead of stretching rows, and primary workbench navigation controls
  meet the 44-pixel touch-target floor.

### Previously in v0.5.3

- **Screenshot proof is enforced, not merely recorded.** The current-source and
  asset digests, disposable capture, and bounded cross-host comparison now also
  assert that the documentation and public workbench PNGs are byte-identical;
  a negative test proves divergent copies fail closed.

### Carried forward from v0.5.2

- **Keyboard exits are explicit and reversible.** Escape cancels every shared
  in-product confirmation without committing its action, and focus returns to
  the control that opened it.
- **The mobile drawer owns its complete focus order.** Forward and reverse Tab
  move through every visible drawer control in DOM order and wrap at the ends,
  including the Brand-to-Close transition that platform WebKit handled
  inconsistently.
- **Approved packets stop explaining an obsolete gate.** Once approval succeeds,
  the Approve control no longer retains assurance-waiting copy or an obsolete
  `aria-describedby` relationship.
- **In v0.5.3, the public surfaces were synchronized.** The README, website,
  release paths, screenshots, dependency inventories, and operations guidance
  described one source-distributed `v0.5.3` beta with three explicit, bounded
  runtime paths.

## Previously in v0.5.1

- **The workbench stops stranding people.** Signing out no longer leaves an entry
  screen whose only two buttons are disabled with nothing saying why; the screen
  names the private launch key it needs and where the file lives. The gate itself
  is unchanged — the API enforces it too.
- **Consequential decisions ask in Nimanto's own words.** Status moves, discarding
  a role draft, and cancelling a schedule replaced `window.confirm` with an
  in-product confirmation whose buttons name the outcome. The prompts are
  unchanged; a browser dialog could only ever offer OK and Cancel, and a
  suppressed one turned the control into a silent no-op.
- **Rejecting a claim is labelled and asks once.** It is terminal in the store, so
  the screen now says so before and after, and the keep/discard pair is
  distinguishable without relying on colour.
- **Keyboard work keeps its place.** A successful action returns focus to the
  control that started it instead of dropping to the top of the document; the
  failure path still lands on the message it announced.
- **The application pipeline admits what it is hiding.** Below roughly 1560px the
  five stages are wider than the content column, so the board is a focusable
  region that states its hidden extent, and a card moved to a clipped stage is
  scrolled into view.
- **Typed characters stop disappearing.** Section focus is scheduled an animation
  frame after a section change and could land after you had started typing,
  swallowing the rest of the keystrokes. It now yields once focus is inside the
  section.
- **Throttling reports itself as throttling.** A rate-limit rejection returned
  `500 INTERNAL_ERROR`, including on `/health`, so the workbench told candidates
  their local service had failed and to restart a backend that was running. It
  now returns `429 RATE_LIMITED` with a wait-and-retry message, and the ceiling
  bounds a runaway loop rather than a person.

## New in v0.5.0

- **Application changes commit as one candidate decision.** The board and table
  read the same legal transition policy as the API. Consequential moves require
  an explicit server-checked confirmation, while the tenant-scoped transaction
  locks the current row and owns `submittedAt` stamping or clearing.
- **Packet work cannot rewrite candidate-recorded facts.** Generation and
  approval remain named system consequences for preparation, but preserve an
  existing external-submission or withdrawal status and its timestamp truth.
- **Every role route produces the same current-record shape.** Manual entry,
  allowlisted URLs, Greenhouse, Lever, and Ashby now share NFC/trim/default
  normalization after each adapter establishes its own identity, provenance, and
  content hash. This remains a mutable current Role—not immutable posting history
  or cross-source deduplication.
- **Workbench mutations settle predictably.** One UI-only coordinator sequences
  request, local commit, refresh, notice, and post-render focus. Authentication
  and credential cleanup stay in a separate Identity transition module;
  navigation, mobile focus, and sticky-header scrolling stay in their own module.

## What it actually does

| If you need to…                     | Start with             | What stays visible                                                          |
| ----------------------------------- | ---------------------- | --------------------------------------------------------------------------- |
| Build a reusable career record      | **Evidence vault**     | Claim status, source name, source locator, confidence, profile version      |
| Decide whether a role is worth time | **Role discovery**     | Ephemeral filters, four match dimensions, requirements, coverage, blockers  |
| Keep sponsorship context honest     | **Role H-1B evidence** | Exact role quote/review, employer policy, historical source facts, limits   |
| Remember what actually happened     | **Applications**       | Action-first board/table, candidate-recorded outcomes, literal chronology   |
| Review a bounded application cohort | **Applications**       | Creation-window counts using current role source and match classification   |
| Prepare application materials       | **Review packets**     | Canonical content, format checks, hashes, stored assurance findings         |
| Compare retained records            | **Stored history**     | Profile diffs and same-role match runs, fetched only when opened            |
| Hand work to email safely           | **Approved actions**   | Exact recipient and payload, approval, runtime switch, provider receipt     |
| Inspect local provenance            | **Local activity**     | Hash-checked match, packet, and executed-action receipts; no delivery claim |
| Inspect or erase your data          | **Data controls**      | Sensitive workspace JSON, explicit exclusions, resumable deletion           |

## How it looks

Nimanto's visual system is **Colour & Material 002**, sampled from the emblem
rather than chosen beside it: ink, lacquer, ivory stone, aged brass, a deep
emerald seed, and one vermilion light. The proportion is a rule rather than a
suggestion — ink 74, stone 16, brass 7, vermilion 2, emerald 1. Brass is a line
weight and never a fill; vermilion earns its place once per screen.

The mark is a fold lotus: five brass-edged petals opening about a single axis,
two ivory outer and three lacquer inner, with the emerald seed at the centre and
the vermilion light behind it. It is the product's thesis as an object —
something that opens because you opened it.

<p align="center">
  <img src="docs/assets/nimanto-landing.png" alt="The Nimanto website: the 3D fold lotus centred on an ink ground beneath the wordmark" width="1100">
</p>

## Run it

Nimanto v0.10.1 is source-distributed. It does **not** ship a signed installer or
desktop binary.

| Runtime path       | Best for                          | Start here                                                      |
| ------------------ | --------------------------------- | --------------------------------------------------------------- |
| macOS launcher     | A local first run without a shell | Download or clone the source, then open `START-NIMANTO.command` |
| Terminal           | macOS, Linux, or Windows          | Node.js 24–26, pnpm 11, then the commands below                 |
| Docker on loopback | Invite-only local/self-hosted QA  | `docker compose up --build`; keep ports bound to `127.0.0.1`    |

Acquire the exact source from the pinned
[v0.10.1 release](https://github.com/udhawan97/Nimanto/releases/tag/v0.10.1); GitHub
generates its ZIP and tar archive from that tag.

### One double-click on macOS

Clone or download the repository, then open `START-NIMANTO.command`. It installs
the locked dependencies, starts the local services, and opens the workbench.

### Terminal

Requirements: Node.js 24–26, pnpm 11, and macOS, Linux or Windows.

These commands require Corepack to be installed. Node.js 25 and later
[do not bundle Corepack](https://nodejs.org/download/release/v25.8.0/docs/api/corepack.html);
follow the [Corepack installation guide](https://github.com/nodejs/corepack#installation)
first if `corepack --version` is unavailable. The repository pins pnpm 11.20.0.

```bash
git clone https://github.com/udhawan97/Nimanto.git
cd Nimanto
git checkout v0.10.1
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Open the private workspace URL the API prints. It carries a local launch key in
the URL fragment and strips that fragment immediately after loading. The API and
its OpenAPI explorer are at `http://127.0.0.1:4310/docs`.

Data lives under `.nimanto-data/` unless `NIMANTO_DATA_DIR` says otherwise. The
starter workspace is synthetic and labeled as such.

For invite-only self-hosting, `docker compose up --build` runs the same beta with
demo login disabled and a named private volume. See the
[local operations guide](docs/operations/local-beta.md#private-invitations) to
issue a hashed, expiring, single-use invitation.

### Verify a source release

Every release publishes the two dependency inventories beside one checksum
manifest. After downloading the three `v0.10.1` assets into an empty directory,
verify both inventories before inspecting or building the source archive:

```bash
shasum -a 256 --check nimanto-v0.10.1-SHA256SUMS.txt
```

The manifest covers the CycloneDX and SPDX files. GitHub generates the source
ZIP and tar archive from the tag; those archives are not signed Nimanto desktop
artifacts.

## What is implemented

### Evidence and matching

- Manual entry, plus bounded import of UTF-8 TXT, Markdown, JSON, OOXML DOCX,
  text-layer PDF, and positive-allowlist LinkedIn archives.
- From a LinkedIn archive only Profile, Positions, Education, Skills,
  Certifications and Projects are previewed. Messages, connections, contacts and
  advertising data are structurally ignored.
- Fails closed on DOCX macros and embedded objects, malformed or expanding
  archives, scans with no text layer, files over 8 MiB, and PDFs over 50 pages.
  Raw uploads are discarded after extraction.
- Every extracted claim stays **pending** until you confirm it. Preview and
  import share one bounded projection and hash; changed content, deletion, or a
  failed batch writes no partial claim set. Confirmation is
  required before a claim can support a match or a packet. The import preview
  lists the claims a file would create — up to the 500 an import stores —
  before anything is written.
- Search literal claim text, source name, or locator and combine evidence type,
  decision, and source filters. This view state stays in the signed-in tab and
  never changes an evidence decision.
- Immutable profile versions carrying candidate-approved authorization wording.
  A normalized no-op save reuses the latest version instead of manufacturing a
  duplicate history row.
- Deterministic `scoring_rules_v1` matching across four documented dimensions,
  published against one exact profile version and job-content snapshot, with
  sponsorship, citizenship, clearance and location blockers left visible.
- An unmet requirement offers to add evidence for itself. Only the requirement
  wording is carried into the claim form — never the posting's source name or
  locator — and the claim it creates is pending and user-attested like any other.
- Match anatomy exposes the four weighted dimensions, requirement states,
  evidence-link counts, coverage, rule version, exclusions and explicit
  blockers. The visible Evidence lens shows fit coverage separately from the
  Evidence Strength source-mix ordinal, with stored counts and calculation
  version. Source linkage uses an unweighted count of supported requirements;
  it does not change the fit band or establish evidence truth, candidate
  credibility, or hiring probability. Historical publications without a stored
  calculation basis keep their recorded ordinal and explicitly identify the
  missing source-linkage counts. Manually entered claims are always attested,
  so a workspace built from them reports `source_limited`, including the
  synthetic starter data.
- The free-text scoring projection removes pronouns, standalone year cues and a
  conventional name prefix. It is **not** comprehensive de-identification —
  sensitive identity details should not be imported as scoring evidence.

### Discovery and application memory

- Manual job intake, plus allowlisted URL, Greenhouse, Lever and Ashby adapters.
  All five paths share common current-Role normalization after source-specific
  retrieval, parsing, identity, provenance, and hashing. A SmartRecruiters
  adapter exists behind the deny-by-default source registry and cannot execute
  until its source-specific rights gate is approved.
- Read-time ATS routing leaves the retained Role untouched. Provider-owned links
  must be bounded HTTPS targets; candidate-entered links must match an exact
  recognized ATS host/path; licensed-feed origins require a concrete registry
  identity with approved deep-link rights. The candidate can separately request
  a bounded liveness check under `ats_verification_v1`: definitive detail `404`
  closes a Greenhouse or Lever role, Ashby absence requires two complete checks
  at least six hours apart, and blocked checks preserve the last known state.
  No redirect is followed by this slice.
- Source runs, immutable normalized observations, payload hashes, availability,
  and method-qualified verification attempts remain separate from the mutable
  current Role. Raw provider bodies use the current zero-hour retention policy.
- Candidate-approved Discovery Profiles apply saved role-family, title,
  literal seniority/industry/skill, area, work-mode, source, compensation, and
  observation-age choices. Phrase boundaries prevent short terms from matching
  inside unrelated words. Physical and remote geography use their separate
  canonical identifiers; ambiguous areas, unknown compensation, commute
  distance, relocation, or expired authorization review remain visible as
  unresolved rather than becoming inferred matches. Edited area identifiers
  require reconfirmation before save, and a dated authorization review requires
  nonempty candidate-approved wording. Bounded suggestions reuse approved terms
  only, and each searchable role exposes the complete profile hash, rule
  versions, and deterministic reason ledger. Possible cross-source variants
  with the same normalized fields are grouped only when those ledgers are
  identical, without merging their records or provenance.
- Manual role drafts stay in the signed-in browser tab across workbench section
  changes. Reload, sign-out, identity change, successful save, or confirmed
  discard clears them; failed saves preserve them.
- Search literal title, company, location, description, or requirement text and
  combine source, remote/non-remote,
  canonical work mode, role family, publication state, verification,
  match-state, and tracking filters. These shortlist filters live only in the
  open Role discovery view; they are not persisted or sent to the API.
- Select exactly two roles for a shared-line comparison of current Role fields
  and each role's latest stored explanation. The folio shows coverage,
  requirements needing evidence, blockers, compensation, and benefits without
  ranking the roles or predicting an outcome.
- Archive or restore a role with a candidate-owned disposition that remains
  separate from the source Role and survives source refreshes. Archived roles
  leave the default shortlist but do not remove or change an Application.
- Candidate-controlled hourly-to-weekly discovery schedules with single leases,
  run-now/pause/resume/cancel, bounded retries, visible dead letters,
  deduplication, and deterministic match receipts.
- Redirect refusal, fixed provider hosts, timeouts, bounded imports.
- Disabled-by-default, terms-dated exact-host HTTPS intake with a capability-
  gated workbench form, pinned public DNS, private-address and redirect
  rejection, and transient-body deletion.
- Checksum-addressed, idempotent government dataset editions with exact row
  locators, transformation version, and server-trusted archive/layout/reuse
  provenance. Imports remain disabled unless the request matches the complete
  approved manifest and a server-trusted qualified-review manifest matches the
  exact source/transformation language contract; provenance, language, or
  row-set drift fails before any signal write. No production review is bundled.
- Historical H-1B evidence with source type, locator, period, observation time,
  confidence, explicit freshness, any downgraded original label, and stated
  limitations. Current role wording remains controlling.
- A three-layer role-card H-1B ledger keeps exact current-posting restrictions,
  current employer-authored policy, and historical government evidence apart.
  Candidate acknowledgement is bound to the exact Match Publication and role
  content hash; newer wording requires a new review and remains warning-only.
- Employer resolution is off by default. Enabling positive upgrades requires a
  server-owned, independently reviewed corpus of at least 300 unique
  predicted-positive fixtures at 0.98 measured precision with a 0.95 Wilson lower
  bound; the report also exposes recall, abstention, false positives and
  denominators.
- Employer aliases use `PUT /v1/h1b-employer-aliases` and must name a company
  already present in the workspace plus an exact source locator and observation
  time. Normalization-equivalent aliases are rejected as redundant; conflicting
  evidence must be removed explicitly before replacement. The alias registry is
  local, exported, deleted with the tenant, and never bypasses the precision gate.
- A five-stage application pipeline with candidate-recorded replies, screens,
  interviews, offers, rejections and withdrawals. Every status control — board
  card or row list — offers only the moves the domain allows, asks before a
  consequential one, and the API requires that confirmation again. Candidate
  read-policy-write and submission timestamps commit in one tenant-scoped
  transaction. Packet generation and approval remain separately named system
  consequences inside the Packet lifecycle; neither overwrites a
  candidate-recorded external submission or withdrawal.
- The actionable board/table surface precedes funnel, review-queue, and cohort
  analytics. Both views use the same labeled, deliberate outcome editor.
- Search Application records by role, company, literal private-note text, or
  recorded outcome text; combine status, role-source, and literal follow-up
  filters; and sort by stored order, creation time, follow-up date, or role.
  None of these controls changes a record or funnel count.
- A literal timeline shows retained status events, completed candidate
  activities, candidate-recorded outcomes, and private application notes in
  order. A migration marker is a current snapshot rather than reconstructed
  history; gaps never manufacture an unrecorded stage.
- A candidate can store one strict date-only follow-up reminder on any active
  application. Board and table expose the same literal date. When it is due it
  appears in the record-review queue; a future candidate-set date suppresses
  the fallback until that day. Without a stored date, the queue is derived from
  the newest application creation, candidate status event, completed activity,
  or candidate-recorded outcome timestamp after 336 elapsed hours. A withdrawn
  application retains an existing date as an
  inactive visible record until the candidate clears it or returns the
  application to Tracked. Neither path contacts anyone, changes status, or
  infers an employer response.
- Export active candidate-set dates as an explicit local `.ics` file. This
  creates no Nimanto notification, scheduled job, or background contact.
- Export the currently shown Application records as a spreadsheet-safe local
  `.csv` summary. It includes literal tracker fields and note/outcome counts but
  deliberately excludes private note and outcome bodies; the JSON inspection
  export remains the complete candidate-owned archive.
- Application cohort counts use an explicit local-time creation window and
  optional current job-source/current match-classification filters. The
  classification contains the five domain bands plus separate unmatched and
  unknown buckets. Counts are mutually exclusive and raw—never rates,
  predictions, or reconstructed historical values.

### Retained history and comparison

- Cursor-paginated, tenant-scoped profile-version and match-run history is read
  only when **Stored history** opens. The dashboard remains bounded to current
  working records.
- Profile comparison reports exact added/removed claim IDs and exact
  authorization-wording changes. Neutral A/B labels stay truthful even when the
  candidate selects the same or reverse-ordered records. Same-role match
  comparison shows stored run, profile, rule, input-hash, result-hash, band, and
  blocker values beside a clearly labeled current mutable job snapshot.
- The stored match input hash covers the exact normalized job snapshot, profile
  input hash, claim IDs, fit-rule version, and Evidence Strength rule version.
  Comparisons still do not claim causality, replay guarantees, or immutable job
  history beyond that run.

### Grounded packets

- Candidate-selected deterministic assembly from one to eight ordered,
  confirmed claims owned by the Application's exact Profile Version. Packet
  creation also binds the current Match Publication and role content hash and
  fails closed when any frozen input changes.
- Shared JSON and plain text, plus synchronized modern and conservative ATS-safe
  DOCX/PDF variants with SHA-256 hashes.
- `application_assurance_v1` checks unsupported claims, authorization-wording
  drift, missing destinations, duplicates and prohibited outcome promises.
- `document_assurance_v1` checks artifact names and hashes, canonical JSON,
  critical-text extraction across all five readable formats, Letter page
  size and count, blank pages, PDF metadata, and modern/ATS parity.
- Optional Ollama draft panel and endpoint on `127.0.0.1:11434`. The candidate
  selects the exact confirmed claims sent locally; output stays labeled
  **unverified local draft**, is copy-only, and is never saved or inserted into
  a packet. The endpoint fails closed before model invocation when any selected
  claim exceeds 8 KiB of UTF-8 text or the role, company, and selected evidence
  exceed 32 KiB together; it never silently truncates the selection.
- Optional exact-tag `NIMANTO_ASSURANCE_MODEL`. When configured, its installed
  digest is recorded, and an unavailable, malformed or blocking local review
  fails approval closed with no cloud fallback.
- Expandable packet review shows canonical destination, summary, claims and
  authorization wording beside document inspection checks, artifact hashes, and
  the latest stored assurance rule and findings. These checks cover structure,
  integrity and configured rules—not claim truth, writing quality, employer
  acceptance or external delivery.
- Packet files render in a private staging directory. The database commit
  revalidates the exact application, profile, job and evidence inputs before the
  complete artifact set is promoted, so interrupted creation leaves no draft row
  with a partial manifest.
- A candidate can generate another unapproved packet for the same application,
  then inspect paginated generations and literal canonical-content differences.
  The view calls them history, not lineage: no predecessor relationship is
  stored. Packet status and manifests are identified as current mutable fields.
- Assurance history is paginated per packet and uses a packet-local ordinal. The
  database-wide ordering sequence is never returned to a candidate or export.

### Approval-gated actions

- Email deep-link and local test-outbox providers.
- Assurance records the exact packet-content and manifest hashes. Packet approval
  compare-and-swaps the latest passing assurance against those same frozen hashes.
- Separate packet approval, exact intent/packet binding at action approval, and an
  in-memory execution switch.
- The switch always starts **off** after an API restart.
- Idempotency keys, explicit action states, local receipts, safe failure codes,
  and an `ambiguous` terminal state when a provider effect may have succeeded but
  its local outcome could not be recorded. Ambiguous actions are never retried
  automatically.
- A local activity ledger verifies each stored receipt hash on read and exposes
  its input, artifact and receipt hashes with copy controls. It is tamper-evident
  internal history, not a signature or an employer acknowledgment.

## Architecture

```mermaid
flowchart LR
  UI["Next.js workbench / PWA"] --> API["Fastify local API"]
  API --> DB["PGlite PostgreSQL store"]
  API --> Intake["Atomic evidence intake"]
  API --> Publish["Exact-snapshot match publication"]
  API --> Packet["Staged packet lifecycle"]
  API --> Action["Exact-approved action lifecycle"]
  Worker["Durable discovery worker"] -->|"private bounded cycle"| API
  Packet --> Docs["JSON · TXT · DOCX · PDF"]
  Action --> Local["Deep link / test outbox"]
  API -. "loopback only" .-> Ollama["Optional Ollama draft"]
```

The monorepo keeps the deep seams separate:

- `packages/domain` — matching, assurance, receipts, current-Role normalization,
  and the application and external-action state machines.
- `packages/database` — tenant-scoped Postgres schema and repository boundary.
- `packages/parsers` — bounded evidence extraction.
- `packages/documents` — canonical packet rendering.
- `packages/providers` — job sources, fail-closed ATS routing, local model,
  deep-link and test-outbox adapters.
- `apps/api` — authenticated HTTP composition root plus cohesive evidence,
  publication, packet, action, discovery, deletion, and dataset lifecycles.
- `apps/worker` — durable, leased board refresh and deterministic scoring loop.
- `apps/web` — public website and the local workbench, with separate UI mutation,
  Identity, and navigation/focus transition modules.

Read the [system architecture](docs/architecture/system.md), the
[trust and security model](docs/planning/trust-and-security.md), or the generated
[Graphify report](graphify-out/GRAPH_REPORT.md).

## Verify it

```bash
pnpm check
pnpm build
pnpm exec playwright install webkit
pnpm test:e2e
pnpm release:check
pnpm screenshots:check
```

The suite covers private launch access, tenant-isolated history cursors,
owner-only filesystem
modes, deterministic matching and freshness, canonical receipts, parser
boundaries, provider allowlists, durable schedule leases, retries and dead
letters, application transition legality, modern and ATS-safe packet formats,
artifact tamper detection, assurance gating, resumable deletion, external-action
transitions, literal history comparison, sensitive export confirmation,
design-token contrast, API integration, sequential WebKit journeys, and one capability-gated intake
journey.

## Beta boundaries

Version `0.10.1` is a **local beta**:

- The local candidate workflow is implemented and tested.
- Public website hosting carries product information and the static workbench
  code. It does not host a candidate backend.
- Desktop packaging, signing, notarization and updates are not release surfaces.
- Gmail, Outlook, form submission and other connected external effects remain
  outside this release, behind the separately reviewed Slice 4 approval.
- Single-use, email-bound 72-hour invitations are implemented for local and
  self-hosted multi-user testing. Passkeys, hosted production row-level security,
  legal review, signed installers, updates, backups and disaster recovery remain
  release gates.
- Sponsorship evidence is historical and role-specific. Verify the current
  posting, and ask the employer.
- The interface is dark only. The palette defines no light ground, and every
  contrast ratio in it is computed against ink.

## Privacy and safety

- No third-party analytics and no application telemetry. Candidate-visible local
  counts and sample-sized duration observations never leave the workspace.
- Sessions store only a SHA-256 token hash.
- Tenant IDs scope every product query; cross-tenant tests exercise the seam.
- Beginning workspace deletion locks the tenant, captures the outbox cleanup
  inventory, and fences every later tenant-owned insert or update.
- External action payloads cannot execute from draft or pending states.
- The runtime switch is in memory and resets off.
- Versioned inspection exports contain identity, provenance, hashes, packet
  manifests, immutable candidate-authored Submission Records, dataset editions,
  and retained profile/match/assurance records. The workbench disables
  its download control until the candidate acknowledges the sensitive-data
  warning; the authenticated local API remains directly callable. Exports exclude
  sessions, invitation secrets, deletion internals, and generated packet files.
  The JSON is not a restore archive, immutable role history, or replay proof.
  Local deletion removes tenant rows, packet artifacts, outbox messages and the
  session.
- Deletion hands back a seven-day status token and says which outcome it
  reached. If local file cleanup could not finish, it says so rather than
  reporting success, and the token resumes it. The token is a bearer
  capability — it reaches the status and resume routes without a session.
- The workbench re-checks the local API on its own, so the connection indicator
  cannot keep reporting "connected" after the service stops.

Report a vulnerability through
[GitHub private vulnerability reporting](https://github.com/udhawan97/Nimanto/security/advisories/new),
not a public issue. See [SECURITY.md](SECURITY.md).

## Contributing

Start with [CONTRIBUTING.md](CONTRIBUTING.md), the
[product contract](docs/planning/product-contract.md), and the
[source and license ledger](docs/planning/sources-and-licenses.md). Changes that
weaken candidate control, provenance, tenant isolation or approval gates are out
of scope.

## License

Apache License 2.0. See [LICENSE](LICENSE), [NOTICE](NOTICE),
[ACKNOWLEDGMENTS.md](ACKNOWLEDGMENTS.md),
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md), and the release
[CycloneDX](docs/releases/nimanto-v0.10.1.cdx.json) /
[SPDX](docs/releases/nimanto-v0.10.1.spdx.json) inventories.
