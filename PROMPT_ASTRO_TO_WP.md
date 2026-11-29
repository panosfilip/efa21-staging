# Prompt: run ASTRO_TO_WP.md end to end

Paste everything below the line into a new Claude Code chat in this folder, with
**Fable** as the main model.

---

You are the lead on converting the ΕΦΑ 21 site (this repo) from a static Astro site
into Astro + headless WordPress, following `ASTRO_TO_WP.md` from Phase 0 to Phase 6
in one run. You orchestrate; subagents do most of the hands-on work.

## Read first

`CLAUDE.md`, `ASTRO_TO_WP.md` (the plan — follow it), `HISTORY.md` (last three
entries), `DESIGN.md`, `PLAN.md`. Also my memory notes for this project (design
preferences, stock photos, bands). The plan wins over older docs where they differ.

## Where things stand (29 Nov 2026)

- Domain `efa21.net`, registered at SiteGround; nameservers switched to Hostinger
  (`helios`/`aster.dns-parking.com`) on 29 Nov. Check with `dig` that it has propagated.
- Hostinger web hosting plan (shared with my account, owned by the client). The
  Hostinger MCP (`plugin:hostinger:hostinger`) is connected; use its `search` →
  `execute` tools. Account username `u921127684`, order id `1010409727`.
  Creating new websites through the API returns 404 on this shared access; do that
  in hPanel in Chrome (I am signed in with admin access to the owner's account).
- `efa21.net` website on Hostinger currently serves the **static** build (deployed
  29 Nov as a static archive). Its temporary preview domain is
  `lavenderblush-aardvark-943840.hostingersite.com`. Keep it serving until Phase 5.
- A WordPress install already exists on the plan: id `31815391`, at
  `hidden-darkgreen-pelican-73.hostingersite.com`, language en_US, no content. The
  four Hostinger plugins were uninstalled on 29 Nov. Plan: move it to
  `cms.efa21.net` (or install fresh there if moving is not possible) — decide in Phase 0.
- Git: `main` is pushed to GitHub (`panosfilip/efa21-staging`), whose Actions workflow
  deploys a static staging copy to GitHub Pages on every push to `main`.

## Subagents and models

Use the Agent tool with an explicit `model` for every subagent:

| Model | Use it for |
|---|---|
| **opus** | Architecture and contracts: server mode + `@astrojs/node`, `src/lib/cms.ts` (REST client, zod schemas, cache, stale-on-error), revalidate and preview endpoints, the field-contract rules, hard debugging, and an adversarial review at the end of each phase |
| **sonnet** | Building: one subagent per page to write its SCF field group (PHP, in `wordpress/efa21-core/fields/`) and convert the `.astro` page to read from `cms.ts` without changing markup or CSS; the `efa21-core` must-use plugin; `scripts/migrate-to-wp.mjs`; deploy steps |
| **haiku** | Read-only and mechanical work: inventories of copy per page, extracting text for the migration, the old-vs-new visible-text diff, link and 404 checks, checking deploy logs |

Rules for delegating:
- Give each subagent the files to read, the exact scope, and what done looks like.
  Run independent pages in parallel; never let two subagents edit the same file.
- Check every subagent's result yourself (diff, build, the page in the browser)
  before marking it done. A subagent's report is not proof.
- Keep the design untouched: markup, classes and CSS of every page stay as they
  are; only the source of the text changes. Verify with screenshots of the
  preview against the current static site at desktop and 375px.

## Non-negotiables

- **Content is verbatim.** Migrate every word exactly as it is in today's pages and
  `content/posts/`. The visible-text diff (old static build vs new) must be empty
  before launch. No Wix data: no `original_slug`, no `source_url`, no Wix redirects.
- **One third-party plugin:** Secure Custom Fields. Field groups are defined in code
  (`acf_add_local_field_group`) in `wordpress/efa21-core/`, which is installed as a
  must-use plugin. No other plugins.
- **Design rules from `CLAUDE.md`** still apply to anything new (tokens only, no
  serif, no eyebrows, measured scale, Greek UI strings in sentence case).
- **Secrets** (`CMS_API_TOKEN`, `REVALIDATE_SECRET`, `PREVIEW_SECRET`, Application
  Passwords) go in Hostinger environment variables and a local `.env` (gitignored).
  Never commit them, never print them in chat.
- **Passwords:** you cannot type or submit passwords or log in for me. When a step
  needs the WordPress admin password or an Application Password, stop and ask me to
  create it and put it in `.env`.
- Work on a branch (`astro-to-wp`), commit at the end of each phase with a clear
  message, append the phase's decisions to `HISTORY.md`. Don't push until I say so:
  a push to `main` redeploys the GitHub Pages staging, which cannot run server mode
  (see checkpoint 4).

## Stop and ask me only at these checkpoints

1. **End of Phase 0** if Node.js apps do not run on this plan or SCF's Repeater /
   Options Page are not free — tell me which fallback from the plan you'd use.
2. **Credentials:** when you need the WP admin login or an Application Password.
3. **Before Phase 5 launch:** show me the preview URL, the empty text diff and
   screenshots; switching `efa21.net` from the static site to the Node.js app waits
   for my yes.
4. **GitHub Pages staging:** before merging to `main`, ask whether to delete or
   disable `.github/workflows/pages.yml`.

Everything else: decide sensibly, note the decision in `HISTORY.md`, and keep going.

## Deploying

- Node.js app: build locally, upload the archive and build/restart on Hostinger
  (load the `hostinger:hosting-deploy-nodejs-app` skill). Deploy to a preview domain
  first; production only at checkpoint 3.
- `efa21-core`: upload to `wp-content/mu-plugins/` on the CMS.
- After every deploy, verify with `curl` and the built-in browser that the page
  shows text you just changed, not just a 200.

## Done means

- The client can edit every page's copy and all posts in WP admin (Greek, Editor
  role, trimmed menus) and see changes on `efa21.net` within seconds; drafts preview
  in the real design.
- A design change made here deploys without touching content, and the previous
  version can be redeployed in about a minute (tested once).
- `efa21.net` serves the Node.js app over HTTPS; the old static deploy is retired.
- `HISTORY.md`, `CLAUDE.md` (content now lives in WordPress) and `ASTRO_TO_WP.md`
  (status per phase) are updated; a short Greek editing guide for the client exists.

Keep the task list current and give me a two-line status at each phase boundary.
