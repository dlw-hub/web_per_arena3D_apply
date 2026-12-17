# S4-Tech

A responsive Next.js website for S4-Tech, focused on AI model training, data annotation and evaluation, AI-powered applications, and digital marketplace development.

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

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_CONTACT_EMAIL` to the company's contact address. Restart the development server or rebuild for production.

Visitors can prepare an inquiry and open their email application with the message prefilled. They can also copy or download the inquiry to share manually. Until an address is configured, the form offers the copy and download options.

## Website address

Set `NEXT_PUBLIC_SITE_URL` in `.env.local` to the full public website URL when the site is deployed. This enables the canonical URL and the social sharing image in the page metadata.

## Artwork

The hero uses a real-time Three.js scene with procedural metallic ribbons, illuminated fibers, a glowing core, and interactive rotation. The original generated artwork (`public/intelligence-orb.webp`) is used as a loading and WebGL compatibility fallback.

Image prompt:

> Use case: stylized-concept. Asset type: flagship hero artwork for an elite AI training and product engineering studio. Landscape 3:2. A sculptural sphere of intelligence, intricate interwoven glossy dark metallic ribbon layers shaped into a dimensional brain-inspired orb, with delicate fine electric-blue fiber-optic pathways and a bright cobalt blue luminous core. Black titanium with cool blue highlights, several floating tiny illuminated blue particles, architecturally designed and luxury product photography aesthetic. Main sculpture is centered slightly right, with ample dark backdrop, all image edges smoothly fading into the same very dark navy (#080b13). Tangible realistic materials, controlled dramatic rim lighting, exceptional high-end 3D render. Visually refined and restrained, striking sculptural shape, detailed high contrast surface. No text, no logo, no letters, no UI, no watermark, no robots, no human silhouettes.
