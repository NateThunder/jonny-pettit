# Jonny Pettit Website

Premium photography + videography homepage built with Next.js App Router and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run start
```

## Customization guide

### Replace images and video

1. Swap placeholder assets in `public/placeholders/` with Jonny's final exports.
2. Update image references in:
- `components/HeroCollage.tsx`
- `components/AboutSection.tsx`
- `components/WorkSection.tsx`
- `components/TestimonialsSection.tsx`
3. Replace video embed URLs in `components/WorkSection.tsx` (`videoItems[].videoUrl`).

### Update copy

1. Headline/subheading: `components/HeroCollage.tsx`
2. About text: `components/AboutSection.tsx`
3. Work labels and descriptions: `components/WorkSection.tsx`
4. Testimonials: `components/TestimonialsSection.tsx`
5. Contact intro and service labels: `components/ContactSection.tsx`

### Update pricing/services

1. Edit service list and select options in `components/ContactSection.tsx`.
2. Add package/pricing language in the contact intro text block.

### Contact integration

`app/api/contact/route.ts` is a stub endpoint.

TODO in that file:
- Send lead emails via Resend/SendGrid/Postmark.
- Store submissions in your CRM/database.
- Add spam prevention (honeypot and/or CAPTCHA).
