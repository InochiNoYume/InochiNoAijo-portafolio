# Project memory

## Product intent & audience

- Responsive bilingual (ES/EN) portfolio for **InochiNoAijo**, beginner Discord bot developer and community setup hobbyist; target deployment: GitHub Pages.
- Audience: potential collaborators/community owners; content honest — no invented projects; bot concepts, early-progress and "coming soon" sections.
- Sections: Hero (name, avatar, availability badge, quick links), About, Stack & focus, Status/"Próximamente", Contact (GitHub, Discord, WhatsApp), legal footer with Terms & Privacy pages.
- Default language: Spanish; language selector swaps all site text including newly added hero copy.
- Vite + React; `.bolt/prompt` global instructions apply (JSX, Tailwind, lucide-react, `@/` alias).

## Brand personality & voice

- Homura Akemi (Madoka Magica) aesthetic with medium futuristic touch — elegant, dark, slightly mysterious.
- Voice: honest, humble-but-ambitious, transparent about being early-stage.
- **No emojis anywhere** — lucide-react/SVG icons only.

## Visual design & UX direction

- Dark base palette, violet/purple accents, glow effects.
- Fully rounded design language: fluid rounded corners on cards, buttons, panels; no rigid straight edges.
- Hero redesigned to a more cinematic/editorial composition: "console-style" visual card with the real avatar integrated — explicitly less template-like.
- Animated background is now a code-built scene (orbs, grid, sparkles, futuristic lines); video `public/videos/homura.mp4` slot remains reserved but video could not be attached — animated scene is the working default.
- Real Homura avatar image (square) integrated as the main avatar; fallback removed/no longer needed.
- Smooth fluid animations on mobile and desktop; respects reduced-motion preference.

## Decisions, constraints & rationale

- Only `.bolt/prompt` stack; no extra UI/icon packages.
- Default ES confirmed; contact channels: GitHub/Discord/WhatsApp; rights-reserved footer with "© 2026 InochiNoAijo", Terms of Service (Madoka Magica fan-work mention) and Privacy Policy in both languages.
- User attempted to send avatar photo and animated background video; only the photo arrived — video must be left as a repository slot (`public/videos/`), with animated background as fallback.
- Build passes with no errors; contact links remain placeholders ("pendiente") with typed structure for easy activation.

## Open questions & assumptions

- GitHub, Discord, and WhatsApp URLs still pending from user.
- Video file still not in repo; user may retry or keep animated background permanently.
- Bot concept names in About/Stack drafted by assistant; user hasn't reviewed wording.