# Naya: B2B website explorations

Nine self-contained homepage concepts. The selected Open Studio direction uses a real-photo desktop collage throughout the full page, with signature butter yellow `#FEFFA8`, warm neutral surfaces, and the reference-style blue folders. Blue is limited to folders, links, and small selection details; the rejected electric-blue fills are removed.

## Preview

From this directory:

```sh
python3 -m http.server 4317 --bind 127.0.0.1 --directory dist
```

Then visit `http://127.0.0.1:4317/` and use the concept switcher.

Current directions:

- `?concept=world`: **The Open Studio.** The selected direction, expanded into a full desktop-collage page. Naya’s supplied wooden-steps portrait anchors the hero, with background people removed. Large type, selection handles, blue folders, photo windows, and an email composer carry the theme through the page. The interactive invitation is section three. The rest of the page includes a switchable work showcase, workshop and coaching offers, founder story, resource collection, and a brief that reflects the visitor's selection.
- `?concept=workbench`: **The Workbench.** A spatial collection of real work. Filter projects and open details, including an existing AI editing walkthrough.
- `?concept=invitation`: **The Invitation.** A personal letter that adapts to brands, leadership teams, and established creators, with a brief builder that opens an email draft.

The original `editorial`, `studio`, and `founder` directions and previous `signal`, `cut`, and `system` directions remain accessible from **All concepts**.

## Scope and assets

The selected Open Studio design also powers the production Next.js homepage. `npm run prepare:studio` generates server-rendered markup, scoped CSS, client interactions, and only the required public assets. This runs automatically before `npm run dev` and `npm run build`. Edit the source in `dist/`, then regenerate. The exploration selector and archived directions remain local only. Existing resource, account, and application routes stay available, and homepage presence analytics are retained. Enquiries open an email draft addressed to the partnerships address for the visitor to review and send.

The on-set photograph, portraits, Future GPT artwork, and AI editor video are copied from the existing public assets. The current hero is `assets/naya-hero-clean.png`, edited with the built-in image tool to remove three background people and their adjacent bags from the user-supplied `IMG_9266.HEIC`. The unedited decoded photo is retained as `assets/naya-hero-photo.jpg`. The earlier AI-generated studio concepts remain preserved but are no longer used in the selected hero. Prompts and provenance are in `image-provenance.md`. The blueprint cover and keynote poster are proposed CSS art direction for existing resources. The Inter font is copied from the project's existing Next.js build cache so the concepts work without a font CDN.

Partner names come from the existing About and Work with Naya pages. The selected copy and design were approved for deployment by Naya on December 13, 2026; the community figure is her updated 350K+.

`previews/` contains desktop screenshots. `dist/` is the complete buildless website; no dependency installation is needed.

## B2B copy direction

The selected page now leads with “Show up. Sound like you.” Brand partnerships remain a distinct offer, while the leader-focused offer is content coaching, with AI as the system to scale it.

The December 13, 2026 agency plan informs the workshop and coaching copy: half-day workshops with social audits; three months of weekly 1:1 work; a tone-of-voice guide; AI setup and voice training; a shared support channel; monthly results reporting; and optional ongoing support. The personalized third section covers brands, agencies, founders, executives, and VC firms.

The source plan's revenue goals, internal conversations, and costs are not published. Pricing is not displayed in this draft. Licensing is described only as a future agency option. Existing on-set images and AI demos are presented as Naya's own work, not as client outcomes for the new program.

The community figure is 350K+, updated directly by Naya on December 13, 2026.

## Release checks

Run `npm run build`, lint the changed React files, and run `node design-concepts/tests/email-brief.cjs --production`. The latter tests the actual generated handlers for all five enquiry routes, including multiline and special-character encoding and the empty-brief guard, without opening an email app or sending a message. Browser checks cover desktop/mobile layout, all offer buttons, project windows, work filters, personalized copy, menu navigation, and required-field validation.
