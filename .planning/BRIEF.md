> Updated scope (2026-10-27): The user revised this original brief. Phase 1 uses only non-personal public/ placeholders and focuses on isolation, one room, and mobile/desktop controls. Start Phase 2 with Firebase login, exact-recipient-UID Storage rules, bucket CORS, and fixture-based access verification. No real personal media may be uploaded until those rules are live. Private delivery must use authenticated SDK getBlob/getBytes or an identity-verifying API; never getDownloadURL token URLs. Load current media as needed and lazy-prefetch only the next room; retain loaded textures/videos unless real-device tests show memory problems. Research, plan-check, and automated verifier are off; final verification is manual real-device testing. The original eviction language below is superseded. No Day 1-6 schedule; use the cut order only if blocked. Current PROJECT.md, REQUIREMENTS.md, ROADMAP.md, and config.json incorporate these changes.
# Birthday 3D Museum: Plan

A walkable, playful 3D world gifted to my partner. Timeline of memories across 5+ rooms, ending in a personal letter. Works on phone and laptop. Ships in under a week.

## Decisions (locked)

| Area | Decision |
|---|---|
| Audience | Partner; opens on phone and laptop equally |
| Deadline | Under 1 week, so scope control beats polish |
| Vibe | Playful, game-like, stylized low-poly, bright colors |
| Camera | First-person, walkable like a 3D game |
| Structure | 5+ rooms, chronological timeline |
| Environment | Built in code (no Blender), rooms driven by config |
| Interactions | Full-screen photo viewer, videos that play on approach, collectible hearts, hidden easter eggs/secret doors |
| Finale | Personal letter in the last room |
| Access | Password gate (verified server-side, not hard-coded in the bundle) |
| Hosting | Same repo **and same Vercel project**; subdomain added to the existing project and rewritten to a `/gift` route |

## Architecture

**Repo layout:** the museum is a new route (`app/gift/`) inside the existing Next.js app. No second app, no monorepo. All 3D code lives under that route (`app/gift/*` plus `components/gift/*`).

**Subdomain (same Vercel project):** add `gift.<your-domain>` under the existing project's Domains settings. In the Next.js proxy/middleware file (named `proxy.ts` in Next 16; confirm against the version in the repo), check the `host` header: if it starts with `gift.`, rewrite to `/gift/...`. Optionally, on the main domain, redirect or 404 `/gift` so it isn't reachable there. Skip that block on `*.vercel.app` preview hosts so previews can still be tested at `/gift`. Local dev: `gift.localhost:3000` works in modern browsers.

**Framework:** the portfolio's existing Next.js 16 + React 19 + TypeScript, plus React Three Fiber + drei. The scene is a client component loaded with `next/dynamic` and `ssr: false`, so three.js is code-split into the `/gift` route and never touches the portfolio's bundle. Give the route its own layout (route group with its own root layout, or reuse the pattern from the wedding invite page if it has one) so portfolio navigation, theme and global styles don't bleed in.

**Collision:** no physics engine. Rooms and hallways are boxes, so use a simple capsule position clamped against AABB wall rectangles. Lighter on phones and quicker to build than Rapier.

**Access control:** Firebase (already used in the portfolio). One email/password account for her; the "password" is the password for that account. Media lives in Firebase Storage with rules requiring auth, so the password actually protects the photos and videos. Fallback if time is tight: a password checked by a small API route that returns signed media URLs.

**Content as data:** one `rooms.ts` config drives everything.

```ts
type Room = {
  id: string;
  title: string;          // e.g. "Where it started"
  dateLabel: string;      // e.g. "2021"
  theme: { wall: string; floor: string; accent: string };
  items: Item[];
  collectibles: { x: number; z: number }[];
};
type Item =
  | { kind: 'photo'; src: string; caption: string; pos: Vec3; rotY: number }
  | { kind: 'video'; src: string; caption: string; pos: Vec3; rotY: number }
  | { kind: 'letter'; text: string; pos: Vec3 };
```

Adding a room = adding an object to the array. Swapping placeholders for real media = editing `src` fields only.

## World layout

- One straight timeline: Entrance hall, then Room 1, hallway, Room 2, hallway, Room 3, and so on, ending in the Letter Room.
- Each room is the same template (about 12x12 units) with its own colors, frame arrangement and props.
- Vary frame styles so it doesn't feel repetitive: wall frames, polaroids on strings, a projector/TV for video, a freestanding photo pedestal, a hanging photo cluster.
- Entrance hall: title text ("Happy Birthday [name]"), "Enter" button (this tap also unlocks audio and video on iOS).

## Interactions

1. **Photos:** walk close, frame glows and a prompt appears ("Tap / press E"). Opens a full-screen viewer with caption; close to return.
2. **Videos:** start muted and play when you get within a few units; unmute on tap. At most 2 videos active at once.
3. **Collectibles:** floating hearts/stars in every room, HUD counter (e.g. 7/20), pop animation and sound on pickup.
4. **Easter eggs / secret doors:** a few hidden spots (a painting that moves, a wall that opens). Collecting all hearts unlocks one **secret bonus room** (best video or private message). The Letter Room is **never** gated behind the hearts, so she can't get stuck before the finale.

## Finale: the letter

Last room: a desk with an envelope. Interaction opens a full-screen letter with a gentle typewriter reveal, soft music, and confetti at the end. Content to be written by me (see open items).

## Controls

- **Desktop:** WASD + mouse look (pointer lock, entered via the Enter button), E/click to interact, Esc releases the mouse.
- **Phone:** left-thumb virtual joystick to move, drag on the right half to look, tap to interact. Landscape and portrait both work.
- **View: first-person** (her eyes, no avatar), so no character model or animations are needed.
- Game feel without an avatar: smooth acceleration/damping, subtle head-bob and footstep sounds, slight FOV kick when moving, and a short ease when stopping near an interactable.

## Performance budget (phones are the constraint)

- Images: resized to 1024 px max side (2048 only for hero shots), WebP.
- Videos: 15 s or shorter, 720p, H.264 MP4, small bitrate, `playsInline`.
- Load only the current room and the next one; unload earlier rooms' textures.
- No real-time shadows: use baked-looking blob shadows and emissive materials. Use fog to hide the distance.
- Cap device pixel ratio at about 1.5-2, and use instancing for repeated props and collectibles.
- Target: smooth on a mid-range phone, and a total first-load under about 10 MB before media.
- A real loading screen with progress, since a blank page ruins the first impression.

## If Blocked

Cut extra rooms beyond five, then the secret bonus room, then the second easter egg, then music. Never cut mobile controls, the password gate, or the letter.

## Risks

- **iOS Safari:** no pointer lock, so touch controls are required; video and audio need a user tap first (the Enter button).
- **Memory on phones:** too many large textures crashes the tab, so stick to the budget above.
- **Scope creep:** the config-driven rooms are the defense; do not hand-build scenes.
- **Spoilers:** keep the app behind the gate and don't link it from the portfolio homepage.
- **Layout/style bleed:** the portfolio's global CSS, theme and nav must not render in `/gift`; verify in Phase 1.
- **Shared Firebase project:** use a separate Auth account for her, and check Storage rules so the gift media path requires auth without loosening anything the portfolio relies on.
- **Last-minute content changes:** keep media in Storage, not baked into the build, so swaps don't need a redeploy.

## Open items (before release)

- [ ] Final selection of photos and videos, grouped by period for each room
- [ ] Room titles and date labels for the timeline
- [ ] Letter text
- [ ] The password (and how I'll share it with her)
- [ ] Music (royalty-free or something personal that I have the rights to use)
- [ ] Color palette per room
- [ ] Birthday date and the exact time I want it to be ready