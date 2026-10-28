# Birthday Museum: private content and release

The world is a synthetic placeholder preview in local development. Production defaults to a closed preparation page until the recipient and live Storage verification are configured. `GIFT_ALLOW_PUBLIC_DEMO=true` explicitly exposes only the synthetic demo; never use it to publish personal content.

## Live access comes before personal uploads

1. In the existing Firebase project, create the intended recipient email/password account and record her exact UID. Password stays private; never put it in source, `.planning`, or a public environment variable. Enable email/password authentication if necessary and authorize the gift domain.
2. Set `GIFT_RECIPIENT_UID` and `GIFT_ALLOWED_ORIGINS` (e.g. `http://localhost:3000,https://gift.YOUR-DOMAIN`) privately in your shell and run `node scripts/gift-setup.mjs`. This generates a UID-specific rules snippet and CORS config under ignored `.gift-setup/`; it does not deploy anything.
3. Merge the snippet into existing Storage rules. Do not replace unrelated bucket rules. Overlapping wildcard `allow read` rules are additive: any broad existing public read covering `/gift/` must be narrowed while preserving other portfolio paths. Gift writes are denied to clients; owner provisioning uses authenticated Firebase/Google administration.
4. Apply the generated CORS file to the existing bucket using the owner's authenticated Google Cloud tools: `gcloud storage buckets update gs://YOUR-BUCKET --cors-file=.gift-setup/cors.json`. Include only the actual local/preview/production origins you need, no wildcard.
5. Upload **only a synthetic access-fixture.txt** to `gift/RECIPIENT_UID/access-fixture.txt`. Run `scripts/gift-verify-access.mjs` with `GIFT_BUCKET`, UID and short-lived `GIFT_RECIPIENT_ID_TOKEN` / `GIFT_UNRELATED_ID_TOKEN` privately provided through environment variables. Recipient must receive 200; anonymous and unrelated accounts must receive 401/403. Do not print/commit tokens. Verify a real browser SDK `getBlob` request too, to cover CORS.
6. Only after live rules and fixture/CORS checks pass, set `GIFT_STORAGE_VERIFIED=true` alongside `GIFT_RECIPIENT_UID` in the existing Vercel project's server environment. Then upload private `content.json` and media under `gift/RECIPIENT_UID/`. Never use `getDownloadURL()` token links, public Vercel Blob, public/, or git for personal content.

The application uses a separate named Firebase Auth instance with session persistence. Firebase validates passwords. Exact-UID Storage rules, not a client UI comparison, protect all manifest/media bytes. Every private path is validated; getBlob creates session-scoped object URLs that are revoked on sign-out. No public gift signup.

## Personal content schema

Create `content.json` privately. Room IDs and item IDs come from `src/components/gift/rooms.ts`; optional missing images remain clearly empty placeholders. Example with fictional placeholder text only:

```json
{
  "recipient": "Your partner's name",
  "rooms": {
    "beginning": {
      "title": "Where it started",
      "dateLabel": "Your date",
      "items": {
        "beginning-photo": {
          "caption": "Your own memory caption",
          "storagePath": "gift/RECIPIENT_UID/beginning.webp"
        }
      }
    }
  },
  "letter": {"title":"Just for you","body":"Your real letter, with paragraphs separated by newline characters.","signature":"Your signature"},
  "bonus": {"title":"One more thing","body":"Your private bonus message"}
}
```

Photos: WebP max side 1024px (2048px only for selected hero shots). Clips: H.264 MP4 <=720p and <=15s. Optional `musicPath` must be inside the same recipient namespace. The current and next room load lazily, with session cache retained for backtracking. Sign-out stops media and clears private resources.

## Hosting and evidence

Add `gift.YOUR-DOMAIN` to the **existing** Vercel project and point DNS as Vercel instructs. Existing proxy handles `gift.`; previews use `/gift`. No second project. Check HTTPS, noindex/neutral previews, recipient login, unrelated-account denial, media CORS and sign-out on a fresh device. Regression-check portfolio and wedding routes.

No recipient UID, personal media/letter, existing cloud CLI credentials, domain confirmation or exact birthday deadline was supplied to this session. These facts cannot be manufactured. Source implementation and synthetic preview can be completed without them, but a real private production release cannot be declared verified until they are supplied and tested.
## Optional memory games (Phases 5–6)

The modern gallery adds a console in **Where it started**, a photo-puzzle table in **Our little adventures**, and a keepsake box in **More of this, please**. Numbered clue plaques live in **Where it started**, **The days we keep**, and **Everyday magic**. All are optional; the main letter never depends on games or hearts.

The private manifest may include `games`. Older manifests without it remain valid. The generated content template now includes synthetic game examples: replace the prompts/options/feedback/clues/reward copy and puzzle image before release. They are examples, not facts about your relationship.

- `quiz`: title, 1–12 questions (default five), rewardId. Each question has a unique id, prompt, 2–4 options, zero-based answer index, hint, correct feedback and wrong feedback.
- `puzzle`: title, hint, authenticated storagePath and rewardId. Uses a 3×3 tap/keyboard swap puzzle; every arrangement is solvable. Use a portrait 4:5 WebP for the most natural fit.
- `clues`: exactly three records with stable ids `clue-one`, `clue-two`, `clue-three`, title/body/hint/options/zero-based answer. The ids match physical gallery plaques; the text can be completely personal.
- `box`: title, the three clueIds and rewardId. Clues can be found in any order. Box answers use accessible selectors instead of guessing unsupplied dates.
- `rewards`: unique id/title/body plus optional storagePath for a private photo. References must point to a defined reward. URLs and cross-recipient paths are rejected; public `demoSrc` fields are never accepted from the private manifest.

Questions, answers and clue solutions are sent only to the signed-in recipient in the protected manifest. They are game content, not a security challenge against that recipient. Use no real account passwords or sensitive authentication answers as puzzle clues.

Game progress stays in memory for the current visit. Close/Skip retains progress without marking completion. Reveal grants the optional keepsake with a visible assisted label; no score or penalty. The paused **Keepsakes & clues** collection reopens rewards and saved clues. Refresh resets this progress; sign-out unmounts the experience and clears progress/media references. Nothing is written to localStorage or cloud saves.

Private game photos follow the existing getBlob cache and exact-UID rule/CORS sequence. Generate templates locally, deploy/audit rules with synthetic fixtures, verify recipient/anonymous/unrelated-account outcomes, then upload personal content. No new public media delivery path is introduced.
