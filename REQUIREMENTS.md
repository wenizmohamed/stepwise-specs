# Learn AR with SPECS — Round 3: Exact Submission Requirements

Extracted 2026-12-24 from the official hackathon page and Official Rules at
learn-specs.devpost.com (Round 3). This is the checklist the submission is
built against. Note: this differs from the original task brief in two places —
there is **no Lens Studio Share link requirement** in the actual rules (the
deliverables are a YouTube video + a code repo), and first place is **$1,250**
per the current rules page (the brief's $1,000 figure matches an earlier round).

## Dates

- Submission period: **Dec 22, 2026, 10:00 am ET – Jan 25, 2027, 5:00 pm ET**
  (= Jan 26, 2027, 2:00 am Dubai). Mohamed is registered (solo).
- Judging: Jan 26 – Feb 2, 2027. Winners announced on or around Feb 4, 2027.

## Prizes ($2,500 total)

- First place: $1,250 · Second: $750 · Third: $500
- The hackathon page also mentions a Community Choice ($250 in the brief).
  Every eligible submission earns a Devpost Learn badge + Discord role;
  winners are featured in the Devpost newsletter and socials.

## What to build (Project Requirements, from the Official Rules)

1. A **new** augmented reality Lens for Snap Spectacles (SPECS), created
   during the submission period. Old ideas are fine, old code is not.
2. **Planned with the Devpost Learn skill pack** (`plan-lens` skill, from
   github.com/challengepost/learn-specs) in a coding agent.
3. **Built with CLAD** — the coding agent builds the Lens in Lens Studio
   through the CLAD plugin and the **Lens Studio MCP**.
4. The Lens must run consistently in the **Lens Studio preview** and function
   as depicted in the video and described in the text. No SPECS hardware
   required.
5. Toolchain: Lens Studio **5.25+** (fallback 5.23.2 if sign-in fails),
   Node.js, Git, a skills-capable coding agent. Project starts from the
   SPECS **Base Template**.

## What to submit (Submission Requirements)

1. **Demo video** — public on YouTube, **under 2 minutes** (rules: "should be
   less than two (2) minutes. Judges are not required to watch beyond two
   minutes"). Must include a **screen recording of the Lens running in the
   Lens Studio preview**. No third-party trademarks or copyrighted music
   without permission. Reviewers will not clone or run the project, so the
   video has to show it working end to end.
2. **Code repository** — GitHub, GitLab, or Bitbucket, public or private.
   Must contain the **Lens Studio project files** and a **`devpost/` folder in
   the repo root** with the planning documents the skill pack writes
   (`devpost/design-brief.md`). If private, it must be on GitHub or GitLab and
   shared with **testing@snapchat.com** and **judges@devpost.com** before the
   deadline. (Recommendation: publish it public — removes the sharing step.)
3. **Text description** — what the Lens does, who it is for, and what was
   learned (features and functionality).
4. All submission materials in English (or with English translation).

## Judging

- Stage One: pass/fail — the project reasonably applies the required tools
  (skill pack + CLAD + Lens Studio MCP) and meets the requirements above.
- Stage Two, three **equally weighted** criteria:
  1. **Design** — a complete, coherent product experience, not just a
     technical proof of concept.
  2. **Innovation/Idea** — how creative and novel the concept is versus
     existing concepts.
  3. **Presentation** — the video clearly demonstrates the project working
     end-to-end; the pitch communicates the problem, who it is for, and why
     it matters; easy to follow.

## Eligibility notes

- Open to individuals of majority age, teams, and organizations. Not open to
  residents of Brazil, Quebec, Russia, Crimea, Cuba, Iran, North Korea, or
  other comprehensively sanctioned countries. UAE is eligible. Mohamed
  (Dubai, UAE, solo) is eligible.
- Multiple submissions allowed if each is unique and substantially different.
- Optional live sessions (ET): "Before It Ships" feedback session Fri Jan 8,
  11 am ET; "Will It Ship" live project review Thu Jan 21, 11 am ET, via the
  #devpost-learn-feedback Discord channel, tagged "Learn AR with SPECS".

## The intended build flow (from the hackathon, for the on-PC session)

1. Create SPECS project from Base Template in Lens Studio; File > Save As.
2. Open a terminal in the project folder (the one with `.esproj` and
   `.mcp.json`), Lens Studio open, start the coding agent there.
3. Install CLAD per Snap's guide for the agent (developers.specs.com/docs/clad).
4. Install the skill pack in the project folder:
   `npx skills add challengepost/learn-specs --all -y`
5. Run `plan-lens` (≈20–30 min): it interviews and writes
   `devpost/design-brief.md`.
6. New chat: "Read devpost/design-brief.md and build it for SPECS…" — CLAD
   builds through the Lens Studio MCP; LEAF tests check the done criteria.
7. Judge the Lens in the preview, iterate with design notes, then submit.
