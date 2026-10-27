# Stack Research

**Date:** 2026-10-27. Scope: add the gift to the installed portfolio, not select a new stack.

Use installed Next.js 16.1.4 / React 19.2.3 / TypeScript / Tailwind 4, R3F 9.5.0, drei 10.7.7, Three.js 0.183.1, and Firebase 12.8.0. No upgrade is needed for setup. Load the gift scene from a client entry with a dynamic import; keep Three.js imports inside gift components.

Next.js documents `proxy.ts` request rewrites: https://nextjs.org/docs/app/api-reference/file-conventions/proxy . Extend the existing `src/proxy.ts`, preserving wedding rewrites. Proxy routing does not constitute authorization.

Phase 1 uses non-personal placeholders from public/. At the start of Phase 2, use Firebase Auth for credential verification and Storage authorization for media: https://firebase.google.com/docs/storage/security/rules-conditions . Match the recipient's specific UID, configure bucket CORS, and verify access with non-personal fixtures before uploading real media. Use SDK getBlob/getBytes after sign-in or an API route verifying the recipient identity; never getDownloadURL token URLs.

No physics engine, Blender, extra app, or generic auth package is required. AABB collision and procedural geometry are locked brief decisions.

Confidence: high for installed versions and integration points (source inspection). User disabled further research; implementation and deployed configuration require direct verification instead. Source checks are now recorded in docs/GIFT_RELEASE.md, with live-service gaps explicit.
