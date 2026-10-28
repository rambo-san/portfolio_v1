---
status: resolved
trigger: React duplicate key looking-ahead-extra in WorldRoomView.
---
The cluster layout creates three photos, but its ID generator assigned both the second and third photo the extra suffix. The third now uses extra-2, preserving existing first/second IDs and all three exhibits. Added global and per-room uniqueness regression coverage, including cluster photo count. Verification recorded after checks.

Verification: 32 tests pass; TypeScript and targeted lint pass. Reloaded development preview and visited More of this, please: all three photos render without the duplicate-key overlay.
