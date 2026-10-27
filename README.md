 # Interactive Developer Portfolio & Arcade

A high-performance developer portfolio built with Next.js, showcasing systems engineering skills through interactive browser-based games.

## Tech Stack

- **Frontend**: Next.js 15 (App Router), TypeScript, Tailwind CSS
- **Animations**: Framer Motion
- **Gaming**: HTML5 Canvas (No heavy engines unless required)
- **Styling**: Custom Glassmorphism System

## Project Structure

- `src/components/layout`: Global navigation and footer.
- `src/components/sections`: Landing page sections (Hero, About, Projects).
- `src/components/ui`: Reusable UI tokens (Buttons, Cards).
- `src/app/arcade`: The gaming hub.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000)

## Design System

The project uses a dark, "cyber-premium" aesthetic with:
- Deep space backgrounds (`#030014`)
- Vibrant accents (Cyan, Violet, Pink)
- Glassmorphism for cards and overlays
- Smooth refined animations suited for high-end feel.

## Birthday Museum

Open `/gift` after `npm run dev` for the explicitly labeled synthetic preview. It includes an entrance, five configurable memory chapters, a letter finale, twenty collectible hearts, two hidden discoveries, and a bonus room. Desktop uses WASD/mouse/E; phones use the on-screen joystick, right-side look, and Interact. The letter is reachable without collecting hearts.

Production stays closed until the actual recipient UID and live Storage verification are configured. Private manifest/media uses authenticated Firebase SDK blob reads, never public download-token links. No personal content is included in the repository.

- [Private account, rules, CORS and content setup](docs/GIFT_SETUP.md)
- [Measured validation and remaining release prerequisites](docs/GIFT_RELEASE.md)
- `npm run test:gift` runs meaningful controller/world/privacy/cache tests using Node 24+.
- `npm run check:gift-media` audits the synthetic image/video budgets.

Supply real personal content only after the live exact-UID rules and CORS fixture checks pass. The existing Vercel project and `gift.` rewrite are reused; no second app/project is required.
