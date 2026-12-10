# Project memory

## Product intent & audience

- User imported an existing website ("GIBA") into Bolt for further work/iteration; zip upload isn't supported, so files were batch-attached in chat.
- Site is a branded business/personal site: mission, team, services, focus areas, contact section.
- Import is now complete: source files, `package.json`, and `src/` are all present and wired to an editable React entry point.

## Brand personality & voice

- Branding centered on blue and cyan colors (inferred from logo assets).

## Visual design & UX direction

- Sections: mission, team, services, focus areas, contact; includes animations and outbound links.
- Team/bio imagery is prominent: GIBA logo, Ari portrait, Suzanne portraits, Inon Dinesman portrait — leadership/team bio cards.
- Social-sharing artwork (og-image.svg) and favicon present.
- Styling layer is Tailwind CSS.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript with Tailwind CSS and PostCSS — fully compatible with Bolt.
- Assistant added a dependency manifest, connected the HTML to the editable React entry (was pointing at old compiled files), and removed unused icons.
- Production build passes; dependency install reported two audit notices that don't block the site.
- Duplicate images in `/public` match the original site structure — intentionally kept.
- Compiled browser files used as reference only, not the working base.

## Open questions & assumptions

- Post-import goal (rebuild, restyle, extend, migrate) still unknown.