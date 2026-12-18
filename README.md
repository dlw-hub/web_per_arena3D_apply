# Darren's Portfolio

A responsive personal Next.js portfolio focused on AI model training, data annotation and evaluation, AI-powered applications, digital marketplace development, and personal interests.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser. Next.js will select a different port if that port is already in use.

## Production build

```bash
npm run build
npm run start
```

## Contact inquiries

The contact form sends messages directly through the Next.js `/api/contact` endpoint using SMTP. The public contact address is configured through `NEXT_PUBLIC_CONTACT_EMAIL`, and the server sends to `CONTACT_TO_EMAIL` with the visitor's address as the reply-to address.

For Gmail, enable 2-Step Verification and create an app password at [Google App Passwords](https://myaccount.google.com/apppasswords). Set `CONTACT_SMTP_USER` to the sending Gmail address and paste the app password privately into `CONTACT_SMTP_PASSWORD` in `.env.local`. Keep these SMTP settings server-side. The default SMTP host, port, and secure settings are `smtp.gmail.com`, `465`, and `true`. Restart the dev server or configure the same variables on the production host and redeploy.

The form validates submitted fields, rejects obvious spam submissions, shows a sending status, and confirms success only after the SMTP server accepts the message.

## Recommendations

The recommendations section uses fictional example names, professional roles, and quotes. The six square photographic-style avatars in `public/avatars/` were generated with the built-in image generation tool from prompts describing invented, casually professional adult collaborators with natural expressions, realistic lighting, centered composition, and no branding. Replace the sample profiles in `components/recommendations.tsx` with actual recommendations when available.

## Website address

Set `NEXT_PUBLIC_SITE_URL` in `.env.local` to the full public website URL when the site is deployed. This enables the canonical URL and the social sharing image in the page metadata.

## Artwork

The hero uses a real-time Three.js scene with procedural metallic ribbons, illuminated fibers, a glowing core, and interactive rotation. The original generated artwork (`public/intelligence-orb.webp`) is used as a loading and WebGL compatibility fallback.

The personal portfolio includes the supplied presentation photo (`public/darren-speaking.webp`) and seaside portrait (`public/darren-coast.webp`). The original hobby collage was used as inspiration for three new built-in image generation assets:

- `public/hobby-tennis.webp` — a new candid editorial still life of a black tennis racket and two vivid tennis balls resting on the painted white baseline of a textured dark green outdoor tennis court, warm late-afternoon light, long geometric shadows, subtle cool-blue grade, crisp tactile details, and a diagonal sports-magazine composition.
- `public/hobby-photography.webp` — a new editorial photograph of a black professional interchangeable-lens camera with a wide lens and folded strap resting on a weathered stone overlook by a quiet teal-blue sea, distant coastline, softly blurred horizon, gentle golden-hour light, and a cool blue and muted cream palette.
- `public/hobby-coding.webp` — a new candid editorial image of a minimal dark laptop on a warm wooden desk with softly glowing abstract code lines, headphones, a small coffee mug, daylight through a window, cool slate and deep blue tones, warm natural accents, and photographic depth.

Each hobby prompt requested a 4:3 landscape image and used the supplied collage for hobby inspiration and the seaside portrait for atmosphere. The generated scenes omit people, collage framing, logos, text overlays, and watermarks.

The current hobby gallery uses three newer built-in image generation portraits based on Darren's supplied identity references:

- `public/hobby-tennis-darren.webp` — Darren in a white athletic shirt and black trousers holding a tennis racket on an outdoor green court in afternoon light.
- `public/hobby-photography-darren.webp` — Darren in a black T-shirt and glasses holding a camera at a seaside overlook in golden-hour light.
- `public/hobby-coding-darren.webp` — an ultra-wide lifestyle image of Darren wearing glasses and coding at a laptop beside a coastal window, composed with space for the caption on the left.

Each prompt used the previous hobby artwork as a scene reference and Darren's hobby collage and seaside portrait as identity references. The prompt requested close likeness, natural editorial photography, wide card framing, and clear facial visibility.

The latest gallery uses `public/hobby-tennis-cap.webp`, edited with the built-in image generation tool to remove Darren's glasses and add a backwards black baseball cap while preserving the tennis scene, pose, and likeness. The photography card uses `public/hobby-photography-original.webp`, the high-resolution matching crop of Darren's submitted camera photograph.

The coding card uses `public/hobby-coding-workspace.webp`, edited with the built-in image generation tool to recreate the ordinary indoor workspace in Darren's coding photograph: a wooden desk, neutral wall, laptop, phone and charging cable, natural light, and the same coding pose and likeness.

The updated coding image, `public/hobby-coding-dual-monitors.webp`, was created with the built-in image generation tool using Darren's workstation-style reference. The final prompt specified one laptop, two mounted external monitors, one separate keyboard, a warm wood desk and wall, networking equipment, loose cables and naturally untidy desk clutter, and preservation of Darren's appearance and coding pose in a panoramic composition.

Image prompt:

> Use case: stylized-concept. Asset type: flagship hero artwork for an elite AI training and product engineering studio. Landscape 3:2. A sculptural sphere of intelligence, intricate interwoven glossy dark metallic ribbon layers shaped into a dimensional brain-inspired orb, with delicate fine electric-blue fiber-optic pathways and a bright cobalt blue luminous core. Black titanium with cool blue highlights, several floating tiny illuminated blue particles, architecturally designed and luxury product photography aesthetic. Main sculpture is centered slightly right, with ample dark backdrop, all image edges smoothly fading into the same very dark navy (#080b13). Tangible realistic materials, controlled dramatic rim lighting, exceptional high-end 3D render. Visually refined and restrained, striking sculptural shape, detailed high contrast surface. No text, no logo, no letters, no UI, no watermark, no robots, no human silhouettes.
