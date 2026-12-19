# Mystery Adventure — Build Plan

This is the spoiler-free execution plan for [the project instructions](mystery_adventure_project_instructions.md). It preserves the nine phases in section 12 and turns each into a bounded implementation request. The project instructions remain the requirements authority. The discovery interview is already recorded there; phase 1 formalizes that handoff rather than repeating the interview. Creative choices are delegated to ChatGPT within the confirmed brief.

## How to use this plan

Say **“Implement phase 1”**, then **“Implement phase 2”**, and so on. Each request means: read the source instructions and current project records, carry out that phase, validate its deliverables, update this plan's progress record, and report the result. Stop after the requested phase.

- Inspect/fetch the current relevant base branch before starting. Reuse completed work and preserve existing decisions, newer remote requirements, and unrelated user changes.
- Complete the phase's tasks and completion checks, including its documentation and relevant tests. A proposed outline alone does not complete a phase.
- Prerequisites must be satisfied before dependent work proceeds. If a requested phase is premature, explain the specific missing prerequisite rather than silently doing other phases.
- Independently choose the case, characters, eligible locations, chapter structure, puzzles, final-answer format, and detailed visual treatment within the confirmed brief. Ask only about genuinely material practical conflicts or unresolved constraints, without exposing spoilers. Do not seek approval of story options, shortlists, clues, or solutions.
- Preserve the confirmed outing: one shared iPhone/Home Screen app; Berea and its immediate border areas; open the first clue during the planned customer drink visit at the already-known Fat Head's start; roughly three hours from around 3 p.m. local time in January–May 2027; roughly a quarter mile total per car-to-stop-to-car walk; subsequent stops use free access/parking with no additional required purchases/business entry or scheduled breaks; no printing, writing materials or audio.
- Core play, including later chapters, assistance, and reference evidence, must work offline after a confirmed complete download and offline relaunch. Treat external maps and optional searches separately.
- Keep both players unspoiled. Routine updates, branch/commit names, screenshots, preparation screens, and handoffs must conceal future destinations, story developments, and answers. Put detailed research, route plans, design, and test evidence in clearly labeled development-spoiler records.
- If research, on-site confirmation, account access, or another external dependency prevents completion, preserve the useful work, mark the phase **Blocked**, and identify the exact remaining action. Do not invent a result or mark the phase complete.
- At the end of a phase, give a spoiler-free report of the files changed, practical decisions, verification coverage, remaining uncertainties, and next phase. Keep concrete spoiler-bearing evidence in the separate development records so later sessions can resume.
- Deliver each phase on a descriptively named feature branch: validate the scoped changes, commit them, and push the branch to GitHub before reporting completion. Reuse that branch for follow-ups to the same task. Include the branch and commit in the handoff; if pushing is blocked, identify the blocker explicitly. Merge into the default branch only when requested.
- Requesting one phase does not authorize unrelated features, paid services, or changes to previously selected requirements. Routine implementation choices within the phase can proceed without repeated confirmation.

The early phases produce research and design artifacts. Application implementation begins in phase 6. Phase 6 has ordered work packages below, but **“Implement phase 6” means the whole phase**.

## Progress tracker

Allowed statuses: **Not started**, **In progress**, **Blocked**, **Complete**. Mark Complete only when every completion check is satisfied; retain evidence links in the final column.

| Phase | Deliverable | Prerequisite | Status | Completion evidence / blocker |
| --- | --- | --- | --- | --- |
| 1 | Requirements handoff and decision record | Existing discovery brief | Complete | Interview was already complete; [requirements](docs/requirements.md) and [practical decisions](docs/decisions.md) now preserve its handoff (2026-11-11). |
| 2 | Researched location shortlist | Phase 1 | Complete | Conditional shortlist, 28 remote sources plus user clarification, 34 classified claim/plan records and asset-rights review; see [spoiler-free research readiness](docs/research-readiness.md) (2026-11-11). |
| 3 | Verified clue inventory and feasible route | Phase 2 | Complete | Source-based route estimates and explicit reference-led/short-walk redesign close B02/B04; actual parking restriction handled. [Spoiler-free readiness](docs/research-readiness.md), concealed feasibility closure (2026-11-11). No field test claimed. |
| 4 | Coherent story and puzzle architecture | Phase 3 | Complete | Actual concealed story/puzzle blueprint, content/state schema, mobile/offline flows and delegated decisions delivered; 1,024 modeled paths, eight solution models and eighteen negative mutations pass. [Spoiler-free handoff](docs/phase-4-readiness.md) (2026-11-11). |
| 5 | Complete, validated adventure content | Phase 4 | Complete | Complete five-chapter/eight-puzzle corpus, eighteen evidence records, original local assets, typed solutions/assistance, content inventory, authoring/review and passing validation; see [phase 5 readiness](docs/phase-5-readiness.md) (2026-11-11). |
| 6 | Working mobile game application | Phase 5 | Complete | Complete native mobile app, typed progression/working aids, persistence/recovery and verified version-atomic offline packages; normal/assisted/browser-process offline completion and update/storage fault checks pass. [Spoiler-free handoff](docs/phase-6-readiness.md) (2026-11-11). Actual iPhone checks remain phase 7. |
| 7 | Tested and refined release candidate | Phase 6 | Complete | Software/refinement checks pass; user confirms their iPhone preparation/install/download/offline-reopen check works and directs advancement. Main also records saving/restoration and explicit installed/offline context confirmation. Accepted as sufficient for progression; expanded device coverage/model/iOS remain unspecified, not invented. [Testing readiness](docs/testing/readiness.md), [D14](docs/decisions.md) (2026-11-11). |
| 8 | Working GitHub Pages deployment | Phase 7 | Complete | Production workflow 43044731665 successfully deployed `7c3d785`; actual-origin [run 43051242904](https://github.com/arutt99/BereaHunt/actions/runs/43051242904) passes all 65 file checks, full normal/assisted offline completion, save/restart/package checks and browser-process offline reopening. [Deployment](docs/deployment.md), [testing readiness](docs/testing/readiness.md). |
| 9 | Final experience audit and release verdict | Phase 8 | Complete | **Ready**, 2026-11-11: all 24 acceptance criteria and source success criteria reconciled; full local software/browser suites rerun, live job/log evidence re-read, accepted iPhone report preserved. No essential unverified factual dependency or release blocker. Estimates, unperformed field/independent/expanded-device checks and conditional date-specific refresh remain explicit in [final readiness](docs/testing/readiness.md); detailed audit is concealed. Published app bytes unchanged. |
| v2 | Experience overhaul (spoiler-free summary) | User review, 2026-11-11 | In progress | Case, puzzles and visual design rebuilt so real places are the primary clue path, with full backups. Emulated end-to-end playthrough passes in light and dark, offline included. Remaining: real-iPhone recheck of v2, field walkthrough (not performed) and player timing. Concealed record: `docs/development-spoilers/v2/design.md`. Phase 9's "Ready" verdict applied to v1 and does not carry over. |

## Project records and recommended structure

Create these files as their phases require them; this plan does not create empty deliverables or claim the work is already done.

```text
docs/
  requirements.md                  # Confirmed requirements and practical constraints
  decisions.md                     # Spoiler-free practical decisions and open constraints
  content/
    authoring-guide.md              # Editing instructions, without case details
  testing/
    test-plan.md                    # Spoiler-free check matrix
    readiness.md                    # Spoiler-free coverage, limitations, and verdict
  development-spoilers/             # Clearly labeled; not routine player reading
    decisions.md                    # Delegated design choices and rationale
    research/
      locations.md                  # Candidate records and shortlist
      facts.json                    # Fact IDs, evidence, verification status
      verification.md               # Review results and unresolved physical checks
      route.md                      # Route, access, pacing, contingencies
    design/
      story-and-puzzles.md           # Mystery, chapters, dependencies, puzzle specs
      content-model.md               # Data fields, references, validation rules
      experience.md                  # Mobile flows and visual treatment
    content-review.md               # Puzzle, narrative, and factual review
    testing/
      results.md                     # Actual checks, environments, findings, fixes
      field-review.md                # What was actually checked on site, or remains open
      final-audit.md                 # Detailed supporting audit evidence
  deployment.md                    # GitHub Pages setup, updates, rollback, known limits
site/                               # Only deployable static application and assets
  index.html
  manifest.webmanifest
  service-worker.js
  assets/
  styles/
  scripts/
  content/                         # Structured adventure data and separate solution data
scripts/                            # Development-time content validation/build utilities
tests/                              # Meaningful engine and browser regression coverage
```

**Recommended technical baseline:** static HTML, CSS, native JavaScript modules, structured JSON content, a web app manifest, and a service worker for complete offline availability. Use no runtime framework or backend unless a concrete benefit justifies one. Keep authoring/research files outside the deployed `site/` artifact. Choose exact tooling in phase 6, reusing phase 5 validation work. Deliver this one adventure first; do not build a multi-adventure platform, CMS, accounts, synchronization, or manual save transfer. GitHub Pages, reliable local persistence, complete offline play/relaunch, Home Screen support, and no paid service/API dependency for core play are confirmed requirements.

### Records that must survive between phases

- **Decisions:** item, status (confirmed/recommended/open or delegated design choice), selected value or options, source/user decision/date, reason, and affected artifacts. Separate practical decisions from spoiler-bearing delegated choices and factual uncertainty.
- **Location records:** stable ID, name, address/coordinates, exact public viewpoint, current legibility, access restrictions, arrival-time hours/daylight, free parking permissions, usable car-to-stop-to-car walking distance, permanent features/history, source images and reuse rights, seasonal/change risks, sources/review dates, puzzle opportunities, safety/accessibility, actual on-site checks, outstanding questions, fallback options.
- **Fact records:** stable ID, precise claim, location ID, source URLs and supporting evidence, image capture/publication dates separately from review dates, verification classification, confirmed viewpoint/availability, uncertainty, and any physical check still needed. Historical existence does not establish present visibility.
- **Puzzle records:** stable ID, chapter/location, objective, observations and fact IDs, clue, solution/variants, justification of every reasoning step and plausible alternatives, three hints, separate reference-evidence and reveal behavior, rewards/unlocks, narrative purpose, difficulty/target time, automatically surfaced prior evidence, interaction/working aids, offline assets, and testing status.

Use the source classifications exactly: **Verified**, **Provisionally Verified**, **Unverified**, **Rejected**. Automated checks can enforce records and references; they cannot establish that a physical claim is true.

## Phase 1 — Discovery and requirements

**Outcome:** a durable handoff of the already-confirmed discovery brief, ready for research without re-interviewing the players.

**Tasks**

- Translate the current source brief into a concise requirements checklist with links to the authoritative sections. Preserve confirmed constraints, delegated choices, research needs, and genuinely open practical decisions.
- Record the selected geography/start, one shared car and iPhone, duration and walking limits, seasonal/daylight constraints, spending/entry restrictions, personal pauses, phone-only materials, and no audio.
- Record the grounded detective/case-file direction, fair 5–10 minute puzzle targets, readily available assistance without penalties or delays, approximate 75% evidence/25% interactive mix, and brief final submission plus optional full explanation.
- Record mandatory Home Screen installation, complete offline download/readiness/relaunch, local progress, separate reference-evidence/reveal actions, and spoiler protection.
- List remaining practical unknowns such as exact date, device/iOS version, and optional independent app testing. None implies an assumed helper, scheduled recheck, or commitment to a particular release day. Ask only if a missing constraint actually blocks the next work.

**Deliverables:** `docs/requirements.md`, `docs/decisions.md`; initial success criteria and practical constraints in the requirements brief.

**Completion checks**

- Requirements match the existing discovery brief; no repeated interview, invented new restrictions, or requests to approve delegated story/route choices are introduced.
- Every remaining item is identified as a practical decision, research task, or delegated design task. Geography, device arrangement, offline support, and tone are already established.
- The handoff is spoiler-free and gives phase 2 enough scope without requiring an exact play date or an uncommitted tester.

**Source:** sections 1–3, 7, 9, 12–14.

## Phase 2 — Location research

**Outcome:** a documented shortlist with factual support and clearly identified unknowns.

**Tasks**

- Research the selected starting arrangements and candidates in Berea/immediate border areas using municipal/park sources, historical organizations, official businesses, recent imagery, and credible local reporting. The players have clarified an ordinary customer drink visit at the known start; no separate noncustomer lot-opening permission is required. This does not imply business participation in the game.
- Populate location and fact records, including exact sources, evidence dates, public viewpoints, access, relevant physical details, and change risks. Cross-check important claims independently where possible.
- Separate historical facts from current physical observations. List any information that cannot be established online.
- Independently shortlist candidates for reliable puzzle potential, historical/nature interest, compact route fit, free access/parking, short round-trip walks, arrival-time hours/daylight, and reference-evidence alternatives. Do not show future destinations to either player or invent features/participation.
- Identify usable image/reference assets and their source/licensing constraints; do not assume an online photograph can be redistributed.

**Deliverables:** `docs/development-spoilers/research/locations.md`, `facts.json`, and preliminary questions in `verification.md`; a spoiler-free readiness update.

**Completion checks**

- Every shortlisted location has the required record fields; unknowns are explicit rather than filled with guesses.
- Proposed physical observations reference evidence and carry a verification classification.
- The shortlist explains inclusion/rejection and remains within the selected scope. Research supports puzzle opportunities without committing to unsupported story details.

**Source:** sections 3–4, 9–10, 12.

## Phase 3 — Verification and feasibility

**Outcome:** a concealed feasible route within the confirmed brief and dependable facts around which puzzles can be designed.

**Tasks**

- Audit each candidate observation for exactness, current visibility from the intended public viewpoint, access, safety, and durability. Resolve conflicting sources and classify remaining uncertainty honestly.
- Plan around no on-site helper. Where online evidence is inadequate, seek stronger evidence, replace the dependency, or redesign around verified in-app reference evidence with the physical observation optional. Verify access separately if directing players to the stop. Record real physical checks only if performed; do not ask either player to inspect clues in advance.
- Exclude unverified, provisional, and rejected facts from essential puzzle dependencies. Replace weak candidates or narrow the design; seek a user decision if the selected scope must change.
- Develop a route from the planned starting customer drink visit with fewer worthwhile stops, limited driving, free permitted parking/access at subsequent stops, and roughly a quarter mile total per usable car-to-stop-to-car walk. Budget roughly three hours including travel/puzzles from around 3 p.m. America/New_York in January–May 2027, accounting for late-stage daylight/hours and seasonal/weather risks. No additional scheduled meals/breaks or required return to the start. Cite distances, estimates, and assumptions.
- Assign every viable location-dependent puzzle opportunity a feasible fallback and identify any unresolved prerequisites.

**Ownership clarification:** these are ChatGPT's research tasks. The user is
comfortable finding ordinary local parking, so routine availability is an
accepted planning assumption, not a separate player approval or capacity
guarantee. Use ordinary legal public/visitor parking and handle actual known
restrictions. Baseline route fit needs credible map/source-based walking and
driving estimates during phase 3; an exact bay survey or physical walkthrough
is not required. A date-specific refresh of temporary closures, hours/events
and conditions belongs near play in phase 9 if the date becomes known. Do not
turn either check into a request for player clue reconnaissance.

**Deliverables:** updated fact/location records; `docs/development-spoilers/research/verification.md` and `route.md`; spoiler-free coverage/conflict report.

**Completion checks**

- There is a feasible route and sufficient **Verified** observations for the intended experience. Remaining uncertainty cannot be essential to completion.
- Research never equates an old image or a past historical feature with confirmed present-day access.
- Route estimates state their assumptions; no fabricated distances/hours/permissions or unsafe investigation stages remain.
- Unconfirmed essential dependencies have been replaced or redesigned; a fallback alone does not verify them. Unperformed field testing remains labeled unperformed. Any unresolved critical dependency blocks readiness without exposing the clue.

**Source:** sections 3–4, 9–12.

## Phase 4 — Narrative and puzzle architecture

**Outcome:** a complete design blueprint grounded in the verified setting.

**Tasks**

- Independently choose the case, characters, chapter/stop structure, puzzle mechanics, detailed case-file treatment, and brief final-answer format within the confirmed brief. Keep all spoiler-bearing choices out of routine updates.
- Design the grounded present-day mystery with historical connections, its true timeline, motivations, revelations, and final deduction. Show how earlier evidence supports the ending and twists. Do not rely on lying/unreliable testimony, supernatural resolution, obscure remembered details, or long reading exercises.
- Map chapters, destinations, puzzles, evidence, and unlock dependencies. Vary observation, document analysis, testimony, ciphers, and deduction; avoid repetitive counting/date-entry tasks.
- Specify each puzzle's fair reasoning steps, legitimate inputs, plausible alternative answers, solution, hints/reveal, narrative purpose, fact references, rewards, and reference fallback. Target 5–10 minutes per substantial puzzle, with useful assistance readily available and no forced delay or timer. Include occasional destination deductions, confirming the exact verified destination before travel.
- Define the content schema and state transitions, including locked content, completed puzzles, collected evidence, assistance use, and final completion.
- Sketch mobile flows for spoiler-free preparation/install/download readiness, current objective and relevant unlocked evidence together, safe navigation, phone-based working aids/interactive controls, separate reference/reveal actions, resume/restart, and brief final submit/reveal/optional explanation. Target the approximate 75% evidence/25% hands-on mix with no audio, printing, or required notes.

**Deliverables:** `docs/development-spoilers/design/story-and-puzzles.md`, `content-model.md`, `experience.md`; separate delegated-design decision record.

**Completion checks**

- The dependency map has no cycles, missing prerequisites, unreachable chapters, premature revelations, or evidence needed before it becomes available.
- Every essential real-world observation points to a Verified fact. Fictional material is clearly distinguished in authoring records.
- Every substantial puzzle has an escalating hint plan, explained reveal, and a way to continue. Every physical dependency has a fallback.
- Delegated design choices are complete without requesting player approval. Relevant evidence is surfaced automatically; the final challenge combines earlier discoveries through a brief submission with a concise reveal and optional full explanation.

**Source:** sections 2, 4–10, 12–14.

## Phase 5 — Game content development

**Outcome:** a complete adventure dataset, ready for the application to consume.

**Tasks**

- Write final player-facing introduction, chapters, destination instructions, transitions, evidence/documents, testimony, feedback, ending, and practical guidance.
- Finish each puzzle's prompt, accepted variants, fully justified explanation, three hints, reveal, rewards, and narrative-preserving reference evidence. Reference evidence must let players keep solving; opening it must not reveal the answer. Include necessary decoding references/working aids so Googling remains optional.
- Prepare licensed/original assets and accessible descriptions. Use verified reference images only where their accuracy and reuse rights are established; another supported fallback may be used instead.
- Store content as structured data under `site/content/`, following the phase 4 model. Separate solutions/validation rules from presentation and document that client-side answers remain inspectable.
- Review the complete adventure in development records: trace normal and assistance/reference paths; audit fair reasoning, reliable testimony, concise reading, evidence surfacing, pacing, ending coherence, ambiguity, and accidental spoilers. The player experience must not require paper or printing.
- Write the authoring guide and validate IDs, references, required fields, fact eligibility, hint completeness, and progression reachability with development-time tooling.

**Deliverables:** complete `site/content/` dataset and local assets, including an inventory of all required offline resources; validation tooling; spoiler-free `docs/content/authoring-guide.md`; `docs/development-spoilers/content-review.md`; updated design/research records.

**Completion checks**

- All chapters and puzzles are fully authored; no essential placeholder prose, missing evidence, unresolved solutions, or fallback gaps remain.
- Content validation passes. Fact records substantiate all essential observations; a validation pass is not described as physical verification.
- Manual solution reviews establish that clues are sufficient, answers follow logically, hints escalate, and the ending works on both play paths.
- All mandatory story, interactive code, evidence, hints, reveals, and reference assets can be downloaded locally. Content and presentation remain separate without expanding into a general-purpose authoring platform.

**Source:** sections 3–6, 8–12.

## Phase 6 — Application development

**Outcome:** a complete iPhone Home Screen game using the authored adventure, ready for offline play after a confirmed initial download.

Implement these work packages in order. Keep the application usable as each is integrated.

1. **Static foundation and content loading.** Establish the lightweight toolchain, local instructions, responsive shell, relative paths, content loader, and clear errors. Add Home Screen metadata, manifest/icons, and spoiler-free install/preparation instructions. Avoid paid services, secrets, or a runtime backend.
2. **Progression and answers.** Implement deterministic chapter/objective state, text/appropriate short-choice answers and variants, reasonable capitalization/punctuation/whitespace normalization, useful incorrect feedback, unlimited attempts, and correct transitions. Avoid accepting materially wrong answers. Hide locked story/evidence and future destinations in normal navigation/direct view URLs. Include deliberate brief final-submit, concise reveal, and optional full explanation.
3. **Evidence and navigation.** Show the current task with automatically surfaced relevant unlocked evidence, case-file revisits, readable/enlargeable images, phone-based tools and comfortable interactive controls. Conceal the full route; confirm an exact verified destination and arrival instructions after destination deductions. Keep written access/address instructions offline; external maps are optional. Distinguish travel from safe stopped investigation.
4. **Assistance and physical fallbacks.** Add player-requested progressive hints without delays, scoring, or time penalties. Provide an easy-to-find Can't access this clue action that supplies verified reference evidence without solving the puzzle. Keep Reveal Answer separate and deliberate, with full reasoning, continued availability, and progression/evidence equivalent to solving. No GPS/proof of arrival/physical visit is required to use the fallback.
5. **Persistence and recovery.** Save chapter, solved puzzles, evidence, assistance use, and content/schema versions automatically. Restore across reloads, closure, personal pauses, and updates. Handle unavailable storage and malformed/incompatible saves truthfully without silent data loss or arbitrary unlocks; confirm restarts. Encourage starting play in the installed app, verify Safari and standalone storage separately, and do not promise context sharing or recovery after device data removal.
6. **Complete offline download and updates.** Use a service worker/cache strategy covering the entire mandatory adventure, including locked chapters, images, interactive code, hints, reveals, and reference evidence. Clearly confirm complete offline readiness; handle interrupted downloads/retries. Preserve a complete compatible version and its save during failed/interrupted updates; do not mix content versions or reset an active case. Support offline launch after app closure and full completion without essential third-party requests.
7. **Experience integration.** Apply a restrained detective case-file treatment, concise documents, outdoor readability, feedback, and restrained transitions. Support labels, keyboard/focus, contrast, touch targets, reduced motion, and image inspection. No audio or timed pressure. Keep optional external-service failures clear without interrupting offline core play.

**Deliverables:** complete `site/` application; development scripts/configuration as needed; meaningful state/validation/persistence tests; repository `README.md` with actual run/validation commands; updated authoring and experience documentation.

**Completion checks**

- The real adventure runs locally from introduction to ending; solving, hinting, revealing, and fallback paths all preserve progression and story coherence.
- The complete download/readiness check, interrupted-download recovery, offline reload/relaunch, and compatible cache/content updates work without losing progress. Actual iPhone Home Screen validation is separately recorded in phase 7, not inferred from local browser tests.
- Reopening/reloading restores progress including hints/reveals; confirmed restart clears the intended save; corrupt/unavailable storage produces recoverable, truthful behavior. Separate reference/reveal paths remain distinct.
- Normal UI/navigation cannot expose locked story/evidence or solutions in error messages. Document the limits of secrecy on a static host.
- Application and content validation checks pass, with results recorded. Use automated tests for consequential state logic and regressions rather than tests that merely repeat implementation.
- No core feature is an empty demo or disconnected screen. The engine remains maintainable and focused on this adventure, with no accounts/sync/general-purpose platform scope.

**Source:** sections 6–8, 11–14.

## Phase 7 — Testing and refinement

**Outcome:** a release candidate backed by software, puzzle, narrative, and factual review evidence.

**Tasks**

- Execute a test matrix covering correct/incorrect/variant answers, hint order, reveals, fallbacks, sequential unlocking, evidence access, saved/resumed play, restart, storage failures, locked view URLs, maps, and completion.
- Test complete normal and assistance-heavy playthroughs, including closing/reopening during different stages and inaccessible-location scenarios. Fix failures and rerun the affected checks.
- Test outdoor-oriented layouts, focus, image legibility, comfortable interactive controls, reduced motion, and no-print/no-notes play. Audit full reasoning, reliable testimony, automatically surfaced evidence, concise ending, and estimated versus measured timing.
- Test complete offline download, explicit readiness, interrupted downloads, cache/content update failures, later chapters, assistance/reference paths, and a full offline relaunch/completion. An already-loaded tab alone does not satisfy the requirement.
- Prioritize iPhone Safari and actual installed Home Screen behavior, including standalone launch, closure/reopening, and storage-context differences. WebKit emulation is supporting evidence, not proof of an actual iPhone test. Record exact devices/iOS/browsers and outstanding device checks.
- Conduct puzzle/narrative and critical-fact/access reviews. Use independent app feedback or a physical walkthrough only if available, never as an assumed future fix for essential gaps. Replace/redesign unsupported dependencies rather than asking either player to inspect clues in advance. Fallbacks protect day-of changes, not inadequate verification.
- Track defects by severity and preserve open risks, test limitations, and factual uncertainties. Never claim physical or device tests that were not performed.

**Deliverables:** spoiler-free `docs/testing/test-plan.md` and `readiness.md`; detailed `docs/development-spoilers/testing/results.md` and `field-review.md`; regression tests and corrected application/content/research artifacts.

**Completion checks**

- No known blocking progression failures, essential unverified facts, unsafe directions, missing fallbacks, or unintended normal-play spoilers remain.
- Both full play paths finish coherently; every physical fallback works; fixes have appropriate regression checks.
- iPhone Safari/Home Screen, storage, complete offline play/relaunch, cache updates, and field-review coverage are stated precisely. A required check that could not run is a recorded blocker, not a pass; do not claim actual-device validation from emulation.
- Remaining nonblocking limitations are explicit and compatible with the requirements.

**Source:** sections 3–11, 14.

## Phase 8 — GitHub Pages deployment

**Outcome:** a tested deployment of the release candidate and a repeatable publishing process.

**Tasks**

- Inspect the repository's existing GitHub setup and choose a suitable Pages deployment method. Configure a minimal workflow/artifact if needed; deploy only static application files, not research/author solution documents or development secrets.
- Test the application under the repository's project subpath. Use relative/subpath-compatible routes and asset URLs; account for Pages' handling of direct URLs and refreshes.
- Configure/publish with available authorized repository access. If a GitHub setting or credential is unavailable, finish the configuration/docs and record the exact external step; distinguish deployment-ready from actually deployed.
- Smoke-test the live URL and installed experience: assets, progression, persistence/restart, maps, assistance, distinct reference/reveal paths, spoiler concealment, and completion. Confirm complete offline download, service worker scope, offline relaunch, and cache/content update behavior at the actual Pages base path.
- Document setup, publish/update commands, content validation, rollback/redeployment, storage limitations, static answer visibility, and the deployed revision/URL.

**Deliverables:** working Pages configuration; spoiler-free `docs/deployment.md` and README/install instructions; detailed live smoke-test evidence in `docs/development-spoilers/testing/results.md` and coverage in `docs/testing/readiness.md`.

**Completion checks**

- The actual GitHub Pages URL loads and works under its real base path; deployment success and smoke tests are recorded rather than assumed from a local build.
- An update and rollback procedure exists; the deployed artifact excludes internal authoring/research records and unnecessary files. Client-side solution data remains inherently inspectable.
- No core gameplay requires a backend, API key, or paid service.
- The deployment is a release candidate awaiting phase 9's experience verdict; publishing alone does not establish that the experience is complete.

**Source:** sections 6–7, 11–12, 14.

## Phase 9 — Final experience audit

**Outcome:** an evidence-based release verdict for the complete deployed experience.

**Tasks**

- Audit the deployed version as a two-adult cooperative experience on one shared iPhone from spoiler-free preparation/Home Screen installation and complete download through offline relaunch, play, and ending. Use available actual-device coverage honestly; do not require either intended player to preview the case as the default test plan.
- Review pacing, route/travel assumptions, puzzle variety, clarity, evidence availability, narrative payoff, assistance, fallbacks, and practical usability together.
- Reconcile final content with the fact inventory, route/access review, decisions, testing results, and known limitations. Identify any time-sensitive facts needing a fresh check before play.
- Check every source success criterion and record its evidence. Make necessary refinements, rerun affected tests, and redeploy fixes when required.
- Record the release revision/URL, actual source/check dates, timing assumptions, and remaining practical limits. Classify the verdict as ready or blocked. Recommend a fresh access/hours check if the play date becomes known; do not imply automatic monitoring, a scheduled check, an available helper, or a committed completion day.

**Deliverables:** spoiler-free `docs/testing/readiness.md` with final verdict; detailed `docs/development-spoilers/testing/final-audit.md`; reconciled records, fixes/deployment if needed, completed tracker when justified.

**Completion checks**

- Players can finish the cohesive mystery through normal solutions or assistance, revisit collected evidence, resume progress, and recover from unavailable real-world clues.
- No critical factual dependency is unverified; no unperformed software/device/field test is represented as completed.
- All required checks and release-blocking issues are resolved. Any remaining untested assumptions are explicitly described and cannot undermine essential safety, factual accuracy, or completion.
- The final audit supplies evidence against the confirmed brief and definition of success: compact free route, short round-trip walks, roughly three-hour pacing, fair connected deductions, phone-only/no-audio play, complete offline relaunch, and a concise satisfying ending. The player-facing verdict preserves both players' surprise.

**Source:** sections 1, 3–6, 9, 11–14.

## Handoff record for every completed or blocked phase

Append a dated entry below when a phase is executed. Update the tracker above as part of the same work.

```text
Phase:
Status:
Date:
Delivered files:
Branch and commit:
User decisions recorded:
Checks performed and evidence:
Open uncertainties / blockers:
Next eligible phase:
```

### 2026-11-11 — Phase 1 handoff repair

- **Phase:** 1 — requirements handoff (prerequisite repair for the requested phases 2–3).
- **Status:** Complete.
- **Date:** 2026-11-11.
- **Delivered files:** `docs/requirements.md`, `docs/decisions.md`.
- **Branch and commit:** `codex/research-feasibility`; artifact commit `41b151ca95cd676e08398125be9a84ac77f44d68`. Tracker/handoff recorded in the following commit on the same branch.
- **User decisions recorded:** preserved the existing completed interview and the user's confirmation of its completion; no new creative approval or requirement change. The previous “Not started” referred to missing handoff files, not incomplete discovery.
- **Checks performed and evidence:** 24 acceptance criteria traced to source sections; review of confirmed constraints, delegated choices and practical unknowns; local Markdown links and public destination-name scan passed.
- **Open uncertainties / blockers:** exact outing date, iPhone/iOS version and independent app tester remain unknown; none blocks research or implies an assumed helper/recheck/deadline.
- **Next eligible phase:** phase 2, executed below.

### 2026-11-11 — Phase 2 location research

- **Phase:** 2 — location research.
- **Status:** Complete.
- **Date:** 2026-11-11.
- **Delivered files:** `docs/development-spoilers/research/locations.md`, `facts.json`, `verification.md`; supporting delegated decisions in `docs/development-spoilers/decisions.md`; spoiler-free `docs/research-readiness.md`.
- **Branch and commit:** `codex/research-feasibility`; artifact commit `41b151ca95cd676e08398125be9a84ac77f44d68`. Tracker/handoff recorded in the following commit on the same branch.
- **User decisions recorded:** existing geographic/start, free/short-walk/seasonal constraints preserved; shortlist chosen under delegated discretion and concealed from routine updates. No permission presumed from a business name.
- **Checks performed and evidence:** five full location records, including selected start and reserve; 28 dated source records and 34 precise fact records (20 Verified documentary claims, 5 Provisionally Verified, 7 Unverified, 2 Rejected); six eligible documentary inputs. Source IDs, location references, classifications, dates, local links and no-essential-unverified-input checks passed. Image capture/publication dates and reuse constraints recorded; retrieval limits distinguished from successful source reads.
- **Open uncertainties / blockers:** current exact physical legibility and access/walking evidence are explicitly unresolved; conditional shortlist is a research deliverable, not an approved itinerary. No field/image-pixel inspection claimed.
- **Next eligible phase:** phase 3 verification, executed below.

### 2026-11-11 — Phase 3 audit and blocked feasibility verdict

- **Phase:** 3 — verification and feasibility.
- **Status:** Blocked; not Complete and not ready for phase 4.
- **Date:** 2026-11-11.
- **Delivered files:** updated `docs/development-spoilers/research/facts.json`, `locations.md`, `verification.md`, `route.md`; `docs/development-spoilers/decisions.md`; spoiler-free `docs/research-readiness.md`.
- **Branch and commit:** `codex/research-feasibility`; artifact commit `41b151ca95cd676e08398125be9a84ac77f44d68`. Tracker/handoff recorded in the following commit on the same branch.
- **User decisions recorded:** no confirmed requirement relaxed. Story and detailed puzzle authoring remain deferred; no request for either player to inspect concealed clues.
- **Checks performed and evidence:** audited proposed physical observations, rejected weak/disputed dependencies, specified documentary redesigns and separate reference/reveal contingencies; zero unverified physical observations approved as essential. Candidate route and 180-minute budget explicitly distinguish travel allocations/straight-line lower bounds from measured driving/walking. Approximate NOAA-based seasonal sunsets and conservative winter observation limits recorded. Record-integrity, public spoiler-name, link and whitespace checks passed. No physical, iPhone, app, deployment or measured playthrough test performed.
- **Open uncertainties / blockers:** at the initial audit, B01 concerned a no-purchase parking-lot opening; the user's subsequent customer-visit clarification resolves and supersedes it (see follow-up below). Remaining: B02 usable ordinary-bay-to-viewpoint round trips; B03 later-stop free-parking restrictions/final dwell; B04 drivable entrance-to-entrance distances/times. These remain critical to the feasible-route completion check; a reference fallback does not verify them.
- **Next eligible phase:** finish phase 3's access/measurement gates, validate the revised evidence and update this tracker. Phase 4 remains Not started until that passes. No future recheck, helper or specific completion date has been arranged.

### Delivery status — 2026-11-11

The initial GitHub push was rejected by automatic approval review over
authorization to disclose potentially private research/spoilers. The user
subsequently authorized pushing the corrected records to the existing
`arutt99/BereaHunt` repository: “After resolving that, you may push.” This is
explicit authorization for the feature-branch delivery, including the existing
research; no further disclosure approval or default-branch merge is requested.

### 2026-11-11 — starting-arrangement clarification and authorized delivery

- **Scope/status:** starting issue B01 Resolved; phase 1/2 Complete; phase 3 still Blocked on unrelated researcher tasks B02–B04.
- **User decision:** visit Fat Head's as customers for a drink, open the first clue there and begin. The starting venue is known and may be disclosed before play; the case and future destinations remain concealed.
- **Correction:** authoritative brief, requirements/decisions, source inventory, location/route audit and readiness records now reflect the planned customer visit. No noncustomer lot permission, fixed game bay, special access or venue relocation is needed; no staff-delivered clue or brewery game participation is assumed. No additional game-required purchases or scheduled breaks are introduced.
- **Evidence:** S29 is the direct user clarification, separate from the 28 remote sources. Current 34 claim/plan records: 22 Verified (including two user-confirmed plans), five Provisionally Verified, five Unverified, two Rejected; six eligible documentary inputs and zero essential physical observations approved.
- **Branch:** continue `codex/research-feasibility`; the correction/delivery commit is the branch revision containing this entry, following `8d30aaa`.
- **Checks:** record/link integrity, Verified-only essential reference eligibility, public destination concealment, corrected starting references and whitespace checks; no new field/device/game tests claimed.
- **Delivery authorization:** user explicitly approved the push after the starting correction. Retain the scoped feature branch; do not merge into main.

### 2026-11-11 — parking scope and research ownership

- **Status:** phase 3 In progress; no user prerequisite pending. This supersedes the earlier Blocked/standalone B03 parking gate interpretation.
- **User preference:** local parking is plentiful and ordinary availability is not a concern. Record as D13's accepted planning assumption, not a newly verified parking fee, private permission or guaranteed future space.
- **Resolution:** retire B03 as a separate approval/capacity gate. Use ordinary legal public/visitor parking and account for actual known restrictions. No bay survey, special permission collection or player scouting is needed.
- **Research to close now:** ChatGPT documents suitable public approaches, approximate round-trip walks and realistic driving estimates with buffer (B02/B04), and retains source-backed essential puzzle inputs. These belong in phase 3 before phase 4 architecture; they are unfinished researcher work, not something the players must certify.
- **Later check:** a fresh review of date-specific closures, hours/events and weather belongs near the outing/final readiness (phase 9) if a date is known. No ongoing monitoring, advance player walkthrough or scheduled future check is implied.
- **Checks/evidence:** official public-venue/access pages re-read; shared-browser route lookup returned a navigation-tool error and remained at `about:blank`, supplying no new distance/timing evidence. No factual classification, physical inspection or route measurement is invented. Document/link/spoiler and whitespace validation accompany this correction.
- **Files:** authoritative brief, requirements/practical decisions, research readiness, development decisions, location/verification/route policy and this tracker. Fact inventory remains unchanged.
- **Branch:** follow-up on `codex/research-feasibility`, in the commit containing this entry after `87370fa`. Existing push authorization continues; no default-branch merge.

### 2026-11-11 — phase 4 base correction and prerequisite review

- **Phase/status:** phase 4 Blocked by phase 3's remaining completion checks; phases 1/2 remain Complete and phase 3 remains In progress.
- **Base recovered:** fetched `origin/main` at `57bbbf9`, which includes the requirements handoff, practical decisions, research inventory, verification audit and route-planning records. These records were present on GitHub; an outdated local checkout had omitted them.
- **Correction:** removed the incompatible untracked phase 4 proposal and its fixture validator. They had used the obsolete brief, repeated settled decisions, and put design details outside the required development-spoiler directory. They were not valid phase 4 deliverables. No prior approved record or research finding was removed or downgraded.
- **Delivered files:** corrected tracker/handoff and spoiler-free `docs/phase-4-readiness.md`. No replacement plot, puzzle, route or player approval request is introduced before the prerequisite passes.
- **Remaining action:** finish ChatGPT-owned B02/B04 walking/driving estimates in the existing phase 3 records; validate the route and update phase 3's tracker. Then execute the actual phase 4 deliverables under `docs/development-spoilers/design/`, preserving the confirmed brief and delegated creative authority. No player action is pending.
- **Checks:** current-main history and all existing phase statuses reviewed; local document links, required records, phase-status consistency and scoped diff/whitespace checks. No new source, route, device, game, field or deployment verification claimed.
- **Delivery:** `codex/phase-4-architecture`; this entry is included in the correction commit on that branch. Default-branch merge remains outside this request.


### 2026-11-11 — prerequisite closure before phase 4 implementation

- **Phase/status:** phase 3 Complete for the narrowed reference-led route; phase 4 In progress. This supersedes the earlier phase 3 B02/B04 and phase 4 Blocked verdicts.
- **Scope:** user renewed the phase 4 request after the correction-only merge; close the specifically identified researcher-owned prerequisite before dependent design. No discovery or confirmed practical requirement changed.
- **Evidence:** 34 sources, 39 classified records, six location records and six unchanged Verified essential documentary inputs. Travel estimates have source/method/allowance records; chosen optional-walk bounds are explicitly distinguished from measured feature distances. An actual published restriction is handled through revised staging. All prior factual classifications remain intact; no essential physical observation introduced.
- **Files:** concealed research facts, locations, route, verification and feasibility closure; prior route retained as an archive; development decision record; public research and phase 4 readiness; this tracker.
- **Checks:** unique/reference IDs, exact classification counts, Verified-only essential references, zero asserted field checks/essential physical observations, 180-minute planning arithmetic, and whitespace. Browser/API/map-image attempts did not produce measurements and are recorded as limitations, not successful evidence.
- **Remaining limits:** no field/device/playthrough test or future-condition guarantee; final assets, app and release checks remain later phases. No player action pending.
- **Delivery:** same `codex/phase-4-architecture` branch; prerequisite closure committed separately before the substantive architecture commit. No default-branch merge.

### 2026-11-11 — phase 4 implementation and completion

- **Phase/status:** 4 Complete; phase 5 now eligible. This is the substantive implementation, distinct from the earlier correction-only commit `558f356`.
- **Base/prerequisites:** current main `1c0830b`; specifically identified phase 3 closure completed first in `7679991`. Confirmed brief, all existing factual classifications and delegated creative authority preserved.
- **Delivered files:** three required concealed design documents (`story-and-puzzles.md`, `content-model.md`, `experience.md`); structured `blueprint.json`; separate ND design decisions; `scripts/validate_design.py`; detailed concealed `testing/design-results.md`; spoiler-free phase 4 readiness and this tracker. No runtime placeholder corpus or app is represented as finished.
- **Design coverage:** complete case/chronology and fair final deduction; chapter/evidence/location dependencies; eight full puzzle specifications with alternatives, three hints, explained reveal, reference continuation and rewards; exact brief final-answer contract; versioned content/state schema; one-phone working aids, relevant-evidence surfacing, safe travel, complete offline preparation, resume/restart and concise ending/optional explanation.
- **Checks actually performed:** `python3 scripts/validate_design.py --self-test` passes record/eligibility/graph checks, 1,024 modeled completion routes, eight solution models, unique final/roster and eighteen rejected invalid mutations. The single 180-minute budget and approximate interaction mix reconcile. Pre-existing parsed fact records were compared with current-main research and remain unchanged; local Markdown links, public spoiler concealment, specified palette contrast and scoped whitespace checks pass.
- **Limits:** design consistency and author's desk review only; no independent human difficulty/timing, field walkthrough, iPhone/browser app execution, offline relaunch or deployment result claimed. Source-based route ranges and puzzle timing remain estimates. Final assets, corpus and engine are later work.
- **User decisions:** no new discovery or spoiler approval requested; no player scouting/testing obligation introduced. No material confirmed requirement changed.
- **Next eligible phase:** 5 — author and validate the complete corpus/original assets and offline resource inventory under this design. Stop after phase 4; no phase 5 placeholder implementation added.
- **Delivery:** same `codex/phase-4-architecture` feature branch; architecture commit is the revision containing this completion record, following prerequisite commit `7679991`. Push the feature branch; no default-branch merge.

### 2026-11-11 — phase 5 complete content and validation

- **Phase/status:** 5 — Complete. The phase 4 prerequisite is satisfied on fetched main `e25806d`, which supersedes the initial stale local blocked tracker. Phases 3/4 remain Complete; no prerequisite phase is silently reimplemented.
- **Delivered files:** complete `site/content/` corpus and `site/assets/references/`; `scripts/build_content_inventory.py`, `content_answers.py`, `validate_content.py`; `tests/test_content.py`; spoiler-free `docs/content/authoring-guide.md` and `docs/phase-5-readiness.md`; detailed concealed content review and reconciled design/asset/decision records.
- **Content coverage:** five authored chapters, eight puzzles/separate solutions, eighteen evidence/findings, three hints per puzzle, full reasoning/reveal/continuation, unsolved references, phone working-aid configurations, confirmed written arrivals, preparation/practical copy and concise ending/optional full explanation. Four original local diagrams include accessible text and source/rights metadata. All actual content resources have computed sizes/hashes.
- **Practical/user decisions:** all confirmed constraints and delegated creative authority preserved. No new player decision, scouting, spoiler preview, helper, paid service or default-branch merge requested. Pre-existing research/factual classifications remain unchanged.
- **Checks performed:** content inventory check; phase 4 design self-tests; actual corpus/eligibility/references/grants/aid checks; eight authored-input solution models; 65,536 modeled normal/reveal/reference completion combinations; 30 rejected invalid content mutations; eleven regression tests covering typed variants, ambiguity and missing/corrupt later resources. Four SVGs rendered in Chromium 156 with zero text clipping/overlap. Author's desk review traces both full story paths. Local document links, public spoiler scan and whitespace checks accompany delivery.
- **Open uncertainties / limits:** no content blocker. Pacing is estimated, not a measured playtest. This is a complete content package, not an application: phase 6 must implement controls/state/storage and extend the inventory to its actual shell/code/styles/icons before offline readiness. No independent player, physical route, iPhone, installed Home Screen, cache/offline relaunch or live-deployment result is claimed.
- **Next eligible phase:** 6 — the whole application-development phase in this plan. Stop after phase 5.
- **Branch and commit:** `codex/phase-5-content`, based on `e25806d`; the content commit is the revision containing this completion entry and the phase 5 readiness report. Commit/push the scoped feature branch; leave default-branch merging to a separate request.


### 2026-11-11 — phase 6 complete application

- **Phase/status:** 6 — Complete. Fetched main `f9aa141` includes completed phases 1–5; the initial stale local checkout was replaced by this base before application work.
- **Delivered files:** complete `site/` shell, native modules, styles, manifest and neutral icons; whole-application hashed resource inventory; `package.json`, runtime regressions and local browser fault-injection suite; repository README, updated authoring/experience/state/decision records; spoiler-free `docs/phase-6-readiness.md` and concealed `testing/phase-6-results.md`.
- **Application coverage:** real adventure introduction-to-ending, all phone working aids, typed/atomic answers, sequential gates and evidence review, safe confirmed travel/no-visit continuation, three immediate hints, distinct unsolved references/confirmed reveals, concise ending/optional explanation, automatic saves/drafts and confirmed restart. No framework, backend, account, paid service, audio or essential external request.
- **Offline/recovery coverage:** complete local hash/size verification before readiness, isolated staging/atomic activation, durable version pins, failed/compatible/incompatible update behavior, offline page/process relaunch and full completion, later-cache eviction detection/repair, corrupt/incompatible/unavailable/quota storage and key-scoped restart. No automatic progress reset or source-level secrecy claim.
- **Checks actually performed:** eight runtime tests with 256 engine solve/reveal paths; eleven existing content tests; content/design self-tests and exact package inventory; full Chromium normal/assisted offline paths under the repository subpath, compressed static responses, real controls/drafts/locked views/citations, hints/reference/reveal semantics, update/storage faults and offline persistent-browser-process relaunch. Narrow/mobile/desktop geometry, keyboard image inspection, selected contrast, neutral preparation visual inspection, document links/spoiler scope and whitespace checks accompany delivery.
- **Practical/user decisions:** preserved all confirmed constraints, research classifications, authored content and delegated discretion. No player advance clue review, field scouting, helper, new date, paid service, deployment or default-branch merge requested.
- **Limits/open checks:** no blocking local application defect from these checks. Actual iPhone Safari/Home Screen and installed-context storage/lifecycle are phase 7, along with its full experience/refinement matrix. No independent measured timing, physical walkthrough, new source verification or live Pages result is claimed; current estimates/source dates and unknown outing date/device remain unchanged.
- **Next eligible phase:** 7 — Testing and refinement. Stop after the whole requested phase 6; phases 7–9 are not marked Complete.
- **Branch and commit:** `codex/phase-6-application`, based on `f9aa141`; implementation artifact commit `6f0b065ec6911ef0271eb7763daf55b76042fc26`. This exact-hash handoff is the following documentation commit on the same delivery branch. Push both scoped commits; leave default-branch merging to a separate request.

### 2026-11-11 — phase 7 refinement and required device blocker

- **Phase/status:** 7 — Blocked, with all feasible software/refinement work delivered. Fetched main `1667fad` contains completed phases 1–6, superseding the stale local phase 4 checkout. Do not mark phase 7 Complete or advance to phase 8 without its actual-device completion check.
- **Delivered files:** spoiler-free `docs/testing/test-plan.md` and `readiness.md`; concealed `testing/results.md` and `field-review.md`; additional release regression suite, engine-selectable full-path browser suite, focus/touch-target fixes, recomputed application inventory/version 1.0.1, updated README/authoring guide and this handoff.
- **Refinements:** larger source/explanation expanders, stable focus after evidence/grid/undo/reset redraw and focus on newly requested hints. Content/state compatibility, case/answers, confirmed practical choices, factual classifications and route remain unchanged.
- **Checks actually performed:** content inventory; design/content self-tests; eight Node and eleven Python regressions; full Chromium normal/assisted paths with offline browser-process shutdown/relaunch/completion and storage/download/update/cache faults. Additional every-objective release matrix passes at three layout sizes and doubled text, all locked view URLs, empty/wrong typed answers, prior evidence, image zoom/failure, optional-map failure, hint/dialog/control focus, safe no-visit continuation, closure at finding/destination/travel stages, live window conflicts, same-size content-hash mismatch and a real waiting-worker upgrade/compatible offline reopen. No uncaught page errors. Neutral preparation screenshot inspected; links/spoiler/whitespace checks accompany delivery.
- **Reasoning/factual/field review:** all actual puzzle inputs, alternatives, reliable case rules, surfaced final evidence and concise ending reviewed against the corpus/finite models. Critical documentary facts and written access reconciled to existing dated research; no new source retrieval, physical walkthrough, live routing or factual upgrade claimed. Human puzzle/drive/reading timing remains unmeasured; the 180-minute plan is an authored estimate.
- **Exact blockers/limitations:** D01 — no attached physical iPhone, unknown model/iOS; actual Safari/Home Screen installation, standalone closure/relaunch, storage-context and background/update behavior have not run. The required device protocol is recorded in the test plan. W01 — optional supporting Linux WebKit 26.5/build 2336 installation returned policy HTTP 403 `Domain forbidden` at both official download hosts; no WebKit pass claimed. Emulation could not close D01 even if installed.
- **User decisions:** no requirement relaxed and no new decision, player clue preview, scouting, helper, scheduled test/date or paid service presumed. The physical-device gate follows the existing phase 7 plan, not a new approval request.
- **Next eligible phase:** finish phase 7's actual-device protocol, fix/rerun affected checks and reconcile readiness. Phase 8 remains Not started and ineligible; no deployment, default-branch merge or phase 9 verdict performed.
- **Branch and commit:** `codex/phase-7-testing`, based on `1667fad`; implementation/testing commit `1b98c624567be51614c040c086530b5b354a72c8`. This exact-hash handoff is the following delivery documentation commit on the same branch. Push both scoped commits; do not merge main.

### 2026-11-11 — reported Pages landing-page correction

- **Scope:** the user tried the existing GitHub Pages URL and received the rendered repository README. This separate request authorizes the publishing-path repair needed to reach a device-test origin; no phase 7 device pass, completed phase 8 or release is implied.
- **Base/delivery:** fetched merged main `c8824db`; use `codex/pages-publishing-fix`. The delivery commit is the revision containing this correction and its tested workflow. No default-branch merge performed.
- **Cause/fix:** no root app index or Pages workflow exists; the app is in `site/`. Add a minimal official Actions-based Pages workflow with application validation, upload of only `site` contents and deployment restricted to main. Research/docs/tests remain outside the artifact.
- **Practical handoff:** select Settings → Pages → Source → GitHub Actions, merge the reviewed fix and wait for the workflow to succeed. The final app/install address stays `/BereaHunt/`. Exact steps are in `docs/pages-setup.md`; no clue preview is needed.
- **Access/limits:** the Pages settings API returned `Forbidden`; live host reads were denied by HTTP 403 at the environment proxy. No repository setting, successful deployment, live app/device result or corrected live response is claimed. Preserve phase 7's required physical-device blocker and phase 8's outstanding full live verification.
- **Checks actually performed:** workflow YAML/shell validation, restricted deployment/permissions checks and exact 65-file app-only artifact; inventory, design/content self-tests, eleven Python and eight Node tests pass. Local Chromium smoke of the extracted artifact reaches complete readiness, then closes/reopens offline at `/BereaHunt/` with the correct service-worker scope and zero page errors. No app/content bytes changed.
- **GitHub delivery/CI:** implementation commit `6275bf1d553ab8e58e1c92dfd8c7864dc8067bb9`, [PR #9](https://github.com/arutt99/BereaHunt/pull/9). Actual [PR workflow run](https://github.com/arutt99/BereaHunt/actions/runs/43044360719) validated and uploaded the artifact successfully; production publishing was skipped as designed. The following documentation commit records that observed result. Main remains unmerged.

### 2026-11-11 — user-reported iPhone persistence check

- **Evidence:** user reports: “iphone works. Save works. Even after closure and relaunch.” Record as an actual-device user report of function/save/restoration, not an assistant-observed test or a complete device matrix.
- **Status:** D01 partially covered; phase 7 remains Blocked pending precise remaining context/coverage. Safari versus installed Home Screen, offline versus connected relaunch, model/iOS, candidate revision/URL, later-content/assistance and update/context behavior were not supplied. Ask only about missing context, not another repeat of the successful save check or advance clue inspection.
- **Repository:** fetched main `7c3d785` confirms PR #9 is now merged. Reuse `codex/phase-7-testing`, fast-forwarding it to main before this follow-up. No application, content, source classification or requirement changed.
- **Delivered/checks:** reconcile the tracker, spoiler-free readiness and concealed results; documentation links, scoped diff and unchanged application checked. Commit/push this report on the same feature branch; do not merge main or claim phase 8/final release Complete.
- **Follow-up confirmation:** asked whether the test was in the installed Home Screen app with internet off; user answered “Yes it was.” The installed/offline context is therefore confirmed, superseding those unknowns above. Record offline installed saving and closure/relaunch as passed, user-reported; model/iOS, full-game device completion, separate Safari context and device updates remain unreported. Do not repeat the passed check or ask for clue previews.



### 2026-11-11 — accepted device check and phase 8 deployment verification

- **Phase/status:** phase 7 Complete with user-accepted device coverage; phase 8 Complete. Phase 9 is the next eligible phase and remains Not started.
- **User confirmation:** the user reports the previously described iPhone preparation/Home Screen/download/closed-app offline-reopen check works and explicitly directs advancement. Record this as user-reported coverage, sufficient for advancement under D14; do not repeat the check request or infer the expanded device protocol, exact model/iOS, independent playtest or field inspection.
- **Base:** fetched current main `7c3d785368ed12d3642addc41a5f693dc2049991`, already containing merged publishing fix #9. Production run 43044731665, build job 130605558312 and publish job 130605668771 succeeded; this replaces the stale not-yet-merged/deployed handoff.
- **Delivered files:** `docs/deployment.md`; live mode in `scripts/test_browser.py`; read-only `.github/workflows/verify-deployment.yml`; reconciled README, practical decisions, test plan/readiness, Pages setup, authoring/field-review records and detailed development test evidence. No deployable application, case, fact inventory or package bytes changed.
- **Actual live checks:** run 43051242904, job 130628678526, verification revision `6af7be9`; Ubuntu 24.04.5/Python 3.12.16/Chrome 156.0.8078.79. All 65 response bytes match the deployed source, JS/CSS MIME types pass, sampled internal paths return 404, and the worker script/scope match `/BereaHunt/`. Normal and assistance-heavy paths finish offline with all aids, drafts, hints/references/reveals, locked views, prior evidence, optional-map failure and safe no-visit continuation. Failed/same-version verified package checks, exact save preservation, cancelled/scoped restart and full process-shutdown/offline-reopen through ending pass; zero uncaught page errors.
- **Local/CI checks:** existing full local Chromium regression suite and live-mode control flow against an isolated local fixture pass; inventory/design/content checks, eleven Python and eight Node tests, document links, workflow YAML/shell and scoped whitespace checks pass. GitHub PR validation/package runs also pass; production publishing is skipped for PRs as intended.
- **Limits:** workspace proxy rejects the live host, so actual-origin tests run through GitHub Actions. Transient negative-probe 503s were revalidated to 404 before passing. Actual changed-version/incompatible/waiting-worker upgrades remain supported by phase 7's isolated local fixtures; live checks do not mutate production to simulate an upgrade/rollback. User device observations are separately attributed, broader device coverage remains unspecified, and no new physical/source/timing test or final release verdict is claimed.
- **Delivery:** `codex/phase-8-deployment`, [PR #10](https://github.com/arutt99/BereaHunt/pull/10); implementation/check revision `6af7be931311b19474e83d23cca8203ef10883df`. The subsequent documentation commit contains this exact observed-results handoff. Commit/push it on the same branch; do not merge main.


### 2026-11-11 — reconcile phase 8 PR with updated device records

- **Scope/base:** resolve PR #10's documentation conflicts by merging fetched main `65bfc76` (PR #11) into `codex/phase-8-deployment`; no merge into main.
- **Preserved evidence:** keep the full user-reported persistence handoff, including “iphone works. Save works. Even after closure and relaunch” and the “Yes it was” confirmation of installed Home Screen/offline context. Retain both historical coverage limits and phase 8's actual live verification evidence. The earlier Blocked assessment is superseded by the user's later explicit advancement instruction in D14, not by inventing further device tests.
- **Current status:** phase 7 Complete with accepted user-reported coverage; phase 8 Complete; phase 9 Not started. Exact device/iOS and expanded device matrix remain unspecified. No repeated player check or case preview is requested.
- **Validation/delivery:** conflict-marker, documentation-link, phase-status, whitespace and unchanged application/workflow checks accompany the merge commit containing this entry. Push the same feature branch and confirm GitHub reports PR #10 mergeable; automatic CI rechecks the combined branch.

### 2026-11-11 — phase 9 final experience audit

- **Phase/status:** 9 — Complete. **Release verdict: Ready** at the recorded evidence scope. All nine numbered phases are complete; no new phase or player approval is pending.
- **Date/base:** 2026-11-11; fetched main `91282bdb718071ceb052fc25205ed39ea9587d98`, including the merged accepted device and successful deployment records. No merge into main performed.
- **Delivered files:** final spoiler-free `docs/testing/readiness.md`; detailed `docs/development-spoilers/testing/final-audit.md`; reconciled README, deployment/test-plan, concealed testing/field-review records and tracker. Detailed case/route/answer evidence remains concealed.
- **Branch and commit:** `codex/phase-9-audit`; audit artifact commit `3b56ce1c28226457f9c41f9cb3488395bce6ded1`. This exact-hash handoff is the following documentation commit on the same branch; push both scoped commits.
- **Release identity:** game URL `https://arutt99.github.io/BereaHunt/`; audited published source `7c3d785368ed12d3642addc41a5f693dc2049991`, application 1.0.1/content 1.0.0/state compatibility 1. Every `site/` byte is unchanged at the latest base and final audit. No application fix, new download or replacement deployment is required.
- **User decisions recorded:** preserve D13 ordinary parking assumption, D14 accepted iPhone check and the explicit installed/offline save/restoration report. Expanded device scenarios remain unreported; no repeated player check, preview, scouting, helper, monitoring or deadline is presumed. No requirement changed.
- **Experience/factual evidence:** all 24 acceptance criteria and source definition-of-success criteria checked against actual preparation/content/controls, evidence grants, assistance, complete ending, factual/access ledger and single pacing budget. Essential factual inputs remain Verified documentary references; no essential unverified physical dependency or unsafe mandatory visit remains. Source review dates remain 2026-11-11, without a fabricated new retrieval or field check.
- **Fresh checks:** inventory; design/content self-tests and solution/path/mutation models; eleven Python/eight Node regressions; full Chromium normal/assisted offline paths, browser-process reopening and download/update/cache/storage faults; every-objective three-size/doubled-text release matrix, disclosure/focus/image/map/closure/window/worker checks. All pass without uncaught page errors. Neutral preparation capture inspected. All 74 local documentation links resolve; public spoiler scan, ledger/inventory counts, unchanged application comparison and whitespace checks pass.
- **Live evidence:** re-read successful production run 43044731665 jobs and actual-origin smoke run 43051242904/job 130628678526/log through GitHub. The latter records exact release SHA, all 65 published byte comparisons and both complete offline paths. This is existing phase 8 evidence re-read, not a new live execution. Direct workspace host access still returns proxy HTTP 403; no deployment failure is inferred.
- **Remaining practical limits:** no independent playtest, physical walkthrough, timed drive/walk/three-hour outing or sunlight trial; human pacing remains an authored estimate. Exact outing date/model/iOS and expanded on-device coverage remain unknown as documented, with accepted advancement preserved. If the date becomes known, recommend a fresh access/hours/closures/events/roadworks and conditions check near play; none is scheduled. References, safe no-visit continuation and postponement handle unsuitable conditions. Storage eviction and deliberate static-source inspection retain their stated limits.
- **Next eligible phase:** none. The requested final phase is finished; later work is maintenance or a date-informed practical refresh if requested.
- **Fresh GitHub verification:** [PR #12](https://github.com/arutt99/BereaHunt/pull/12) is open and mergeable. Its actual live [run 43080768804](https://github.com/arutt99/BereaHunt/actions/runs/43080768804), job 130732408025, passed against main `91282bd`: all 65 bytes, MIME/internal-file exclusion and full normal/assisted offline/package/save/restart/browser-process completion. Application artifact validation/upload also passed in run 43080769027; publication skipped as intended for a PR. This newly executed check supplements the separately attributed phase 8 evidence above. Detailed log findings are retained in the concealed final audit; no gameplay screenshots or player data were published.

### 2026-11-12 — v2 overhaul (spoiler-free)

- **Request:** The user found v1 weak and asked for an overhaul plus a better visual design. They are a player, so this summary stays spoiler-free.
- **What changed:** New case, chapters and puzzles. Physical places are now the primary path for location clues, each with a "Can't access this clue" backup. New case-file UI (light/dark, bundled fonts). Content is built from a spoiler source with hashed answers. New unit tests and an emulated playthrough replace the v1 validators. The v1 spoiler records moved to `docs/development-spoilers/archive-v1/`.
- **Verification:** Real-world details come from official registries and operator/city pages, reviewed 2026-11-12. Recent-photo evidence varies by feature and is recorded in the concealed design record. No physical visit, real-iPhone test of v2 or player timing has been done.
- **Branch:** `claude/code-review-suggestions-tu7nrq`.

### 2026-11-15 — audit follow-up, minimum scope (spoiler-free)

- **Request:** Address the November 14 spoiler-free audit with the minimum changes that matter for the experience (D16). Daylight is out of scope (D15).
- **What changed (content 2.3.0):** Tightened the deductions the audit flagged. One alibi no longer depends on an approximate travel estimate, one documentary inference is stated at its real strength, and the final question now asks only what the evidence establishes, with the missing link added to an early document. Explanations and the ending match. Corrected the preparation walking line and one location's walk estimate to agree with the documented figures, and removed an unsupported description of a structure's material. Confirmed that every on-site clue has a "Can't access this clue" fallback that carries everything the puzzle needs.
- **Verification:** `npm run build`, `npm test` 6/6, `npm run playthrough` passed in light and dark (Chromium iPhone emulation). One official source re-read on 2026-11-15 and unchanged. No physical visit, real-device test or player timing.
- **Deferred audit items:** two-tab save conflict, recovery confirmation, update-notice edge cases, explanation archive, enlarged-text layout, dark-mode contrast and refreshed readiness documents. Download the final version a day or two before the outing and don't update on the day.
- **Branch:** `claude/epic-bell-nodicr`. Details: `docs/development-spoilers/v2/design.md`.


### 2026-11-16 — clearer opening (spoiler-free)

- **Request:** The user, who is a player, found the opening confusing: it didn't say what the investigation was for.
- **What changed (content 2.4.0):** Chapter 1 now has a short "Your case" card after the opening letter. It states the goal, explains that each chapter says where to go next, says the ending asks for one name, and says where to start. The opening letter is shorter and clearer, connects its two threads explicitly, and briefly says who Baldwin was, citing a fact the game already sources from a historical marker. The scene now opens the envelope before the letter appears, and the button reads "Open the case folder." The first puzzle lists the documents it needs first and groups the others under "Also in the folder." Answers, clues and later chapters are unchanged.
- **Verification:** `npm run build`, `npm test` 6/6, `npm run playthrough` passed in light and dark (Chromium iPhone emulation); Chapter 1 screenshots inspected. No real-device test or player timing.
- **Branch:** `claude/laughing-ride-6vrqs9`. Details: `docs/development-spoilers/v2/design.md`.

### 2026-12-18 — Third edition candidate

The user authorized one overhaul branch covering the interface, creative revision, reasoning, reliability, and verification. Branch feature/experience-overhaul-v3 starts at 48eb0bc. The unchanged baseline is also on archive/v2.4.0-baseline. GitHub branch access did not include tag creation. No merge or publication requested. See the [third edition report](docs/testing/edition-3.md) for the current software checks and limits. The numbered phase verdicts above are historical.
