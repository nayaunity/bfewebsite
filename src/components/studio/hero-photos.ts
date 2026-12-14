type PhotoLayer = { decode(): Promise<void> };

/** Never expose the camera original before the approved outfit has decoded. */
export async function revealHeroPhotos(layers: PhotoLayer[], reveal: () => void, isActive: () => boolean) {
  if (layers.length === 0) return;
  try {
    await Promise.all(layers.map(layer => layer.decode()));
    if (isActive()) reveal();
  } catch {
    // Keep the safe background if any part of the composite fails to load.
    // In particular, do not reveal the original as an error fallback.
  }
}
