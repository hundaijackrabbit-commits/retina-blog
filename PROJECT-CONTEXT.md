# Retina.blog — Project Continuity Notes

Last reviewed: 2026-12-17
Repository: https://github.com/hundaijackrabbit-commits/retina-blog
Production domain: https://retina.blog
Vercel project: retina-blog

## Product direction
Build Retina.blog as a combined premium scientific publication, retinal knowledge platform, and retinal technology intelligence hub.

Positioning (preserve):
- Brand: RETINA.BLOG
- Hero: "See What's Next."
- Descriptor: "The technologies, research and ideas shaping the future of retinal care."
- Editorial principle: "Evidence first. Interpretation second. Hype last."

Audience: retina specialists, ophthalmologists, optometrists, researchers, students, healthcare/technology professionals, and scientifically curious readers.

It is an editorial publication, not a clinic website, generic medical blog, SaaS landing page, or AI content farm.

## Current architecture
- Next.js App Router (JavaScript), Next 16.2.1, React 19.2.0
- Vercel hosting and analytics
- Content stored in local JS data modules; no CMS/database currently
- Main routes: /, /about, /editorial-standards, /article/[slug], /topic/[slug], /robots.txt, /sitemap.xml
- Content/data: lib/content.js, lib/imagingArticles.js, lib/industryArticles.js
- Research notes: /research/
- Images: /public/images/
- Shared components: ArticleCard, EditorialImage, ScientificFigure, SiteHeader, SiteFooter

## Existing content and sections
Homepage includes hero, lead story, The Frontier, Innovation Spotlight, Research/Decoded, Imaging Desk, topic exploration, Industry Watch, Retina as a Window, and Retina Brief.
Topic hubs: Imaging, AI, Innovation, Research, Clinical, Industry.
Article pages already support takeaway, key points, sections, limitations, evidence status, references (including DOI/PMID metadata), related reading, and reading time.
The Retina Brief form is currently a placeholder/demo and is not connected to an email provider.
ScientificFigure component exists but was not integrated into article bodies at the time of review.

## Findings from the December 17, 2026 review
- The live homepage has a strong visual identity and a meaningful editorial information architecture; preserve it.
- The Imaging hub is comparatively mature, with OCT, OCTA, angiography, artifacts, ultra-widefield imaging and adaptive optics coverage.
- Some older V1 articles are still short and explicitly state that primary literature/references are being progressively upgraded. Prioritize article quality and source traceability over mass article generation.
- The repository contains extensive research notes and an asset license register. Preserve attribution and source records.
- Some assets are licensed scientific images; do not assume every image has the same license.
- Explicitly prohibited image: Optical_coherence_tomography_conducted_using_the_Ultreon_1.0_Software.png (coronary/intravascular OCT, not retinal OCT).
- Review and verify DOI/PMID records before relying on them; never fabricate references, evidence levels, trial details or regulatory status.
- Vercel project metadata reported latest production deployment READY but project field live=false; custom domain was responding. Recheck Vercel configuration/production status separately rather than assuming it is an outage.

## Development guardrails
Follow AGENTS.md. Preserve brand, homepage information architecture, routes, evidence/editorial standards, responsive behavior, and existing functionality.
Prefer small, incremental changes and inspect the repository/assets before edits.
Do not add a CMS, database, authentication, payments, advertising, or newsletter backend without explicit planning/approval.
Do not generate filler articles or replace the design with a template.
Maintain accessibility, semantic HTML, responsive images, reduced-motion support, visible focus, and no horizontal overflow.

## Scientific figure integration — December 17, 2026
- Added an inline figure to the `oct-explained` article after its opening section, using the approved `/images/oct/oct-normal-macula-cross-section.webp` asset.
- Figure metadata includes descriptive alt text, an explanatory caption, creator attribution (Wies6014), Wikimedia Commons source identification, and a CC BY-SA 4.0 license link.
- Integrated the existing `components/ScientificFigure.js` into `app/article/[slug]/page.js` through optional article-level `figure` metadata (`afterSection` index).
- Updated the shared component to use a fixed aspect ratio and `object-fit: contain` so scientific scans are not cropped.
- Latest preview commit: `cf37abc3ba35e52564d3dbd13d1a60d077f91058`; Vercel deployment READY: https://retina-blog-kma7pgptu-shah2.vercel.app
- The preview has compiled successfully, but a manual visual review on desktop and mobile is still required. Do not merge to main until that review is complete.

## Additional scientific figures — December 17, 2026
- Added three more optional inline figure records in `lib/content.js`: `oct-vs-octa` (Ktkvtsh, CC BY-SA 4.0), `multimodal-retinal-imaging` (Rene Cheung et al., CC BY 4.0; DOI 10.1080/08820538.2022.2039222), and `retinal-vascular-disease` (Maria Sieglinda von Nudeldorf, CC BY-SA 4.0).
- Captions are intentionally descriptive and bounded to what the licensed asset/source identifies; no clinical diagnostic claims are made from the image alone.
- No figure was added to the ultra-widefield article because the available approved image is a clinical scanner/workflow photograph, not an ultra-widefield retinal image. Do not present it as one.
- Code commit: `f1643d05df6ee719630bda9dacf59de3d34cf74d`. Vercel preview build was still in progress at last check; confirm READY before reviewing: https://retina-blog-jhnn7kgdj-shah2.vercel.app

## Research Library V1 — December 17, 2026
- Created branch `research-library-v1` from `patch-2-article-visuals`; production/main remains unchanged.
- Added `/research-library`, backed by `lib/researchLibrary.js`, which builds a deduplicated source index from article reference metadata already present in the content modules. A code-side count of the current modules found 41 reference occurrences and 29 unique records (17 research-literature records, 1 trial registry, 7 regulatory/guidance sources, 1 standards/technical record and 3 manufacturer records). It preserves original titles, publishers, years, DOI, PMID, URLs and editorial source-type labels; entries link back to every article citing the source.
- Added client-side search across titles, publisher, identifiers, study/source type and related article metadata; filters for source class, article topic, year and study/record type; sorting by newest, oldest, most cited and A–Z; result counts and clear-filters behavior. Each record shows how many articles cite it and links back to those articles.
- Source classes distinguish research literature, trial registries, regulatory/guidance records, standards/technical records, manufacturer material and other sources. The library explicitly explains that being cited does not constitute independent endorsement or verification.
- Added Research Library links in the global subnav, homepage Research / Decoded section and Research topic hub; included the new route in `app/sitemap.js`.
- Latest code commit `a1630a9b95bf21c424f98d088a5cf8a459475931` reached Vercel READY and logged `✓ Compiled successfully`; build output includes static route `/research-library`. Preview: https://retina-blog-dmj3oem5e-shah2.vercel.app
- Next: inspect /research-library on desktop/mobile, test filters and counts, then audit questionable or incomplete source metadata (especially year/type/DOI/PMID and primary-source URLs) before expanding the corpus. Do not merge to production until reviewed.

## Strategic roadmap (proposed)
1. Strengthen existing articles: consistent evidence structure, source links, explicit limitations, updated review dates, authorship/reviewer transparency, and corrections history.
2. Integrate carefully selected, correctly attributed scientific figures into relevant articles using the existing ScientificFigure component and license records.
3. Improve article navigation, visual storytelling and internal links.
4. Build an editorially curated Research Library and Research Radar using verified papers, trials and regulatory sources.
5. Develop interactive Imaging Academy material (OCT/OCTA anatomy, scan interpretation concepts, quizzes) with clear educational scope.
6. Develop a Retinal AI Observatory tracking intended use, regulatory status, validation evidence, limitations and deployment context.
7. Connect and archive Retina Brief only after choosing and approving an email provider/workflow.
8. Later consider author/reviewer profiles and community features.

## Work started December 17, 2026
Branch: patch-2-article-visuals
Changes made:
- app/article/[slug]/page.js: added article breadcrumbs (Home > topic > article) and displayed existing article image/alt text as an article lead image using Next Image.
- app/globals.css: added responsive styling for breadcrumbs and lead images.
- No production/main branch changes; changes are isolated to the patch branch.
- Vercel preview deployments were observed in BUILDING state at last check. Do not claim build success until a deployment reaches READY and the preview is inspected.

Next actions:
1. Manually inspect the latest preview on desktop and mobile, especially /article/oct-explained; verify the inline scan, caption, attribution, license link, breadcrumb and lead image.
2. Check other article lead-image ratios and category breadcrumb routes.
3. If the pilot figure looks right, add further figures only to articles whose subject and asset license match exactly; update docs/ASSET-LICENSES.md if any provenance clarification is needed.
4. Fix any visual issues before opening/merging a PR. Production/main remains unchanged.
