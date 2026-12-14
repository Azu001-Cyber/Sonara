# Sonara

> Speak your mind. Keep it safe.

Sonara is a sanctuary for voice and text journaling, built around privacy
and reflection. This repository contains the marketing website and its
design system.

## What's inside
- **Pages:** Home, About, Pricing, Support
- **Pricing:** Reflect (free), Deep (monthly/annual billing toggle) and Clarity (one-time)
- **Waitlist form:** full name, email and WhatsApp number, with validation
- **Theming:** light by default, dark via `data-theme="dark"`, driven by CSS tokens
- **Design tokens:** colors, type, radius and spacing in `tokens.css`
- **UI Design:** UI design stored in the asset directory

## Tech
TypeScript, React, Tailwind CSS

## Getting started
```bash
npm install
npm run dev
```

## Design tokens
Colors, fonts, radii and spacing live in `index.css`. Toggle the theme by
setting `data-theme` on `<html>`.

## Status
In beta. Waitlist signups are open.