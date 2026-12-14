import test from "node:test";
import assert from "node:assert/strict";
import { revealHeroPhotos } from "./hero-photos.ts";

test("the camera original waits for every photo layer, including the outfit", async () => {
  let finishOutfit!: () => void;
  const outfit = new Promise<void>(resolve => { finishOutfit = resolve; });
  let revealed = false;
  const loading = revealHeroPhotos([{ decode: async () => {} }, { decode: () => outfit }], () => { revealed = true; }, () => true);
  await Promise.resolve();
  assert.equal(revealed, false);
  finishOutfit();
  await loading;
  assert.equal(revealed, true);
});
test("failed outfit loading and abandoned navigation cannot reveal the original", async () => {
  let revealed = false;
  await revealHeroPhotos([{ decode: async () => { throw new Error('Image failed'); } }], () => { revealed = true; }, () => true);
  assert.equal(revealed, false);
  await revealHeroPhotos([{ decode: async () => {} }], () => { revealed = true; }, () => false);
  assert.equal(revealed, false);
});
