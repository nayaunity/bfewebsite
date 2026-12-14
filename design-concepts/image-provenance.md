# Open Studio image provenance

## Current hero: real photo with background removal

Asset: `dist/assets/naya-hero-clean.png` (1086 × 1448).

Source: user-supplied `/Users/nyaradzobere/Downloads/IMG_9266.HEIC`, decoded with `heif-convert` to `dist/assets/naya-hero-photo.jpg`. The unedited web derivative is retained as `dist/assets/naya-hero.jpg`.

Mode: built-in image editing, transparency disabled. Requested edit: remove the three distant people and adjacent handbags from the upper seating tiers, reconstructing the empty architecture. The prompt required preservation of Naya’s face, body, clothing, pose, and the original framing. The result was visually reviewed against the source. No body reshaping was requested for this real-photo edit.

Generated source retained at `/Users/nyaradzobere/.codex/generated_images/01a2719d-9ecc-7161-a838-8018228e163e/exec-2fac72a0-5fa4-47f2-9d34-ebf8ef828c65.png`.

Exact prompt: `prompts/hero-background-removal.txt`.

Desktop folders, windows, selection outlines, cursor, and labels are separate HTML/CSS elements, not baked into the photo. The blue palette follows the reference folders; butter yellow is `#FEFFA8`. Electric `#0000FF` was removed after user feedback, along with large blue fills and blue-tinted page backgrounds.

## Earlier studio concept: corrected asset

Asset: `dist/assets/naya-open-studio-corrected.png`

Mode: built-in image editing. References: the initial generated studio scene and the original stairs portrait. The user requested shorter fingers and slimmer legs to better match her real proportions, while retaining the existing scene. The initial asset remains preserved. The alternative stairs/studio background generated during exploration was not selected or added to the website.

Prompt:

Use case: identity-preserve, precise anatomy correction.
Image 1 is the EDIT TARGET: Naya seated cross-legged in a blue studio with a round window, curved butter-yellow desk, monitor and chrome lamp. Image 2 is the real body/hand/face PROPORTION REFERENCE: the same woman photographed on stairs in the same red outfit.
Change ONLY the woman's hands/fingers and leg proportions in Image 1. Her fingers in the target are too long: shorten them to natural human proportions matching her real hands in Image 2, with correct joints, five fingers per hand, natural nails and relaxed contact. Her thighs and legs in the target are too thick compared to her actual photograph: match the slender leg proportions from Image 2 while retaining the same crossed-leg seated pose from Image 1. Make the anatomy physically credible with natural knees, calves and ankles.
Strict invariants: keep Image 1's exact face, expression, braids, head position, outfit, seated pose, chair, camera angle, framing, circular window, desk, room, all objects, background, lighting and colors unchanged. Do not switch to the stairs scene. Do not regenerate a different person, change the face, move the woman, change her clothing or make any unrelated edits. Keep the full landscape aspect and composition. Photographic texture and lighting must remain consistent. No text or overlays.

## Initial scene

Asset: `dist/assets/naya-open-studio.png`

Mode: built-in image generation with identity reference images. Transparency disabled. Landscape output, 1672 × 941 pixels.

References: Naya's existing `public/yellow-headshot.jpg` and `public/nyaradzo.jpg`. This is imaginative art direction, not a photograph of an actual studio. This earlier scene is no longer used in the selected hero.

## Generation prompt

Use case: identity-preserve. Asset: bespoke photographic hero art for Naya Bere, The Black Female Engineer, a software engineer, content creator and founder selling partnerships, workshops and advisory to executives. Input images: first is exact face/identity reference; second exact identity, red tailored suit, hair and full-body reference. Create a NEW cinematic, sophisticated editorial campaign image, widescreen 16:9. The same Black woman with the same facial identity, blonde-highlighted braids and red tailored outfit is sitting comfortably at an extraordinary butter-yellow sculptural curved desk in a real-looking architect-designed creative studio, looking toward camera with her warm confident smile. This is an imaginative website art-direction concept, not documentation of a real place. Scene: a huge open circular window looks onto an expansive powder-blue sky, cast sunlight, architectural blue walls, reflective polished chrome details, butter yellow #FEFFA8 desk and large rounded architectural forms. A slim unbranded laptop, one oversized cinematic monitor and a sculptural chrome floor lamp communicate a working content and engineering studio without clutter. Pale blue floor. Mature fashion campaign photography, tactile physical materials, realistic shadows, gorgeous daylight, fine photographic texture, strong art direction and unexpected scale. Composition: the woman and desk occupy the LOWER CENTER to RIGHT, camera wide and nearly straight-on, full scene extends edge to edge. TOP LEFT QUARTER is simple blue wall/sky negative space for website text overlay. Woman recognizable and fairly large, not lost in vast room, face visible and faithful to refs. No text, no logos, no stickers, no doodles, no cartoon, no floating icons, no generic AI robot, no holographic dashboards. Photoreal and editorial. Wide landscape format.

## Large-screen resolution follow-up

At widths of 1101px and above, the hero now uses the untouched original `naya-hero-photo.jpg` (4284 × 5712). The desktop cover crop excludes the uppermost row containing the background people; the wide-screen focal position preserves headroom. Smaller layouts retain `naya-hero-clean.png`. No resampling or AI regeneration of the foreground subject is needed for the desktop version.

A built-in image edit requesting a higher-resolution background cleanup was attempted on December 13, but its returned dimensions did not improve on the existing cleaned asset. That candidate was not selected. The production improvement comes from selecting the high-resolution original for the existing desktop crop.
