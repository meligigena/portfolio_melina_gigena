// Sprite grid (src/assets/character/turn-sprite.webp): the head turns from the viewer's left (first frame) to the right (last).
export const SPRITE = { count: 74, columns: 11, width: 480, height: 582, idle: 32 };

// Frames where the eyes are closed: fine while turning, never to rest on.
const BLINKS = [[19, 31], [53, 65]];
// Around the character's center, it looks straight ahead.
const CENTER_ZONE = 36;

export function restingFrame(frame) {
  const rounded = Math.min(SPRITE.count - 1, Math.max(0, Math.round(frame)));
  const blink = BLINKS.find(([first, last]) => rounded >= first && rounded <= last);
  if (!blink) return rounded;
  return rounded - blink[0] <= blink[1] - rounded ? blink[0] - 1 : blink[1] + 1;
}

export function frameForPointer(x, center, screenWidth) {
  const distance = x - center;
  const side = distance < 0 ? center : screenWidth - center;
  const reach = Math.max(CENTER_ZONE + 1, Math.min(side * 0.85, 560));
  const amount = Math.min(1, Math.max(0, (Math.abs(distance) - CENTER_ZONE) / (reach - CENTER_ZONE)));
  return restingFrame(distance < 0 ? SPRITE.idle * (1 - amount) : SPRITE.idle + amount * (SPRITE.count - 1 - SPRITE.idle));
}
