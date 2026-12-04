# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

A mixed audience with no single priority: recruiters and hiring managers sizing Romina up for a role, firmware/IoT engineers and industry peers judging technical depth, and friends, family, and the tennis community who want the personal side. The site has to work for all of them on a single visit.

## Product Purpose

Romina Rivadeneira's personal site: one place that shows the engineer and the person side by side, with equal weight. Success means a visitor leaves knowing both what she builds (embedded firmware and IoT for connected pet products) and who she is (Venezuelan in Ireland, tennis player, photographer, reader).

## Positioning

The specific story only Romina can tell: nine-plus years of firmware and IoT at one company across two countries (Knoxville → Dundalk), a path that started in Valencia, Venezuela and went through Iowa State for Computer Engineering, told in her own voice alongside real hobbies and her own photography.

## Operating Context

- Home page sections: Hero (rotating roles), About (closing with the Journey: Valencia → Ames → Knoxville → Dundalk, which owns the backstory), Skills, Experience (interactive timeline, replacing a PDF résumé), Projects, Hobbies, Contact.
- Separate photography gallery page (`/gallery`) with a masonry grid and zoom-in viewing.
- Content is edited by hand in `src/data/content.ts`; tennis stats and the reading progress get updated periodically.
- Outbound links: GitHub, LinkedIn, Goodreads, Letterboxd, Tennis Ireland player profile.

## Capabilities and Constraints

- Astro + Tailwind CSS 3, static output, deployed on Vercel (`vercel.json`). Repo still carries the `rrivaden03.github.io` name from the earlier Jekyll site; the old Jekyll structure is not in use.
- Content lives in `src/data/content.ts`; the components in `src/components/` render it.
- Employer: Radio Systems PetSafe Europe Ltd (PetSafe Brands). Describe the work only as it appears in the existing copy; do not add product, customer, or metric claims.

## Brand Commitments

- Name: Romina Rivadeneira; mark "RR."
- Voice: dry, playful, self-deprecating humor ("Serves still pending.", "hardware that lies about its own behavior"). Keep the personality but polish it a little to read more professionally. Sand down rough edges, don't remove the jokes.

## Evidence on Hand

- Real photos: `src/assets/profile.jpg`, `src/assets/tennis-team.jpg`, `src/assets/cliffs.jpg`, and 20 travel photographs in `public/gallery/` with written alt text and captions.
- Real project: Dundalk Tennis Club site (dundalkltc.com), built with a fellow club player.
- Real achievement: Leinster League doubles championship (tennis team photo).
- No testimonials, recommendations, or quantified work metrics exist. Do not invent them.

## Product Principles

1. Engineer and person get equal billing. Neither side is a footnote to the other.
2. Every visitor type should find their part fast without the others getting in the way.
3. Her voice is the differentiator: specific, wry, and true beats generic and polished.
4. Show real things (her photos, her projects, her path) and never fabricated proof.
