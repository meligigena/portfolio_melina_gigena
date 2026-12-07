const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const smooth = (value) => {
  const progress = clamp(value, 0, 1);
  return progress * progress * (3 - 2 * progress);
};

const unsmooth = (value) => 0.5 - Math.sin(Math.asin(1 - 2 * clamp(value, 0, 1)) / 3);

// Share of each step, at both ends, in which a project rests centered.
const REST = 0.2;

// With a step (touch screens), every project takes that much scroll and rests centered, so one swipe doesn't fly past several.
export function getGalleryLayout(centers, viewportCenter, step = 0) {
  const offsets = centers.map((center) => viewportCenter - center);
  const travel = offsets.length > 1 ? Math.max(0, offsets[0] - offsets.at(-1)) : 0;
  if (step && travel) return { offsets, travel, step, lead: step * REST, hold: step / 2, distance: (offsets.length - 1) * step + step / 2 };
  const lead = travel ? 72 : 0;
  const hold = travel ? 180 : 0;
  return { offsets, travel, lead, hold, distance: travel + lead + hold };
}

export function getGalleryX(layout, progress) {
  const first = layout.offsets[0] ?? 0;
  if (layout.step) {
    const position = clamp(progress * layout.distance / layout.step, 0, layout.offsets.length - 1);
    const index = Math.min(Math.floor(position), layout.offsets.length - 2);
    const moved = smooth((position - index - REST) / (1 - 2 * REST));
    return layout.offsets[index] + (layout.offsets[index + 1] - layout.offsets[index]) * moved;
  }
  return first - clamp(progress * layout.distance - layout.lead, 0, layout.travel);
}

// Scroll that places the stepped track at x: lets a sideways swipe carry the card under the finger.
export function getScrollAtX(layout, x) {
  const last = layout.offsets.length - 1;
  const target = clamp(x, layout.offsets[last], layout.offsets[0]);
  const index = Math.min(layout.offsets.findLastIndex((offset) => offset >= target), last - 1);
  const moved = (layout.offsets[index] - target) / (layout.offsets[index] - layout.offsets[index + 1]);
  return (index + REST + (1 - 2 * REST) * unsmooth(moved)) * layout.step;
}

// Leaves resting projects alone and finishes a half-done change in the direction of travel.
export function getSnapProgress(layout, progress, direction) {
  const position = progress * layout.distance / layout.step;
  const index = Math.floor(position);
  const part = position - index;
  if (index >= layout.offsets.length - 1 || part <= REST || part >= 1 - REST) return progress;
  return (index + (direction < 0 ? 0 : 1)) * layout.step / layout.distance;
}

export function getProjectState(distance, width, flat = false) {
  const focus = smooth(1 - Math.abs(distance) / (width + 80));
  if (flat) return { scale: 0.95 + 0.05 * focus, y: 0, rotation: clamp(distance / width, -1, 1) * -4 };
  return {
    scale: 0.86 + 0.24 * focus,
    y: -24 * focus,
    rotation: clamp(distance / width, -1, 1) * -4,
  };
}

export function getProjectScroll(layout, index) {
  if (!layout.travel || index < 0 || index >= layout.offsets.length) return 0;
  if (index === 0) return 0;
  if (layout.step) return index * layout.step;
  const position = layout.lead + layout.offsets[0] - layout.offsets[index];
  return index === layout.offsets.length - 1 ? position + layout.hold / 2 : position;
}
