export function unitPolygonPerimeter(sides) {
  if (!sides || sides === 0) return 2 * Math.sqrt(Math.PI);
  return 2 * Math.sqrt(sides * Math.tan(Math.PI / sides));
}
export function sharedWallWax(sides) {
  if (!sides || sides === 0) return unitPolygonPerimeter(0); // circles do NOT share flat walls
  return 0.5 * unitPolygonPerimeter(sides);
}
export function waxPenaltyPct(sides) {
  const hex = sharedWallWax(6);
  return ((sharedWallWax(sides) - hex) / hex) * 100;
}
