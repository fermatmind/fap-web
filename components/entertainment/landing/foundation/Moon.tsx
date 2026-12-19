export function Moon({ angle }: { angle: number }) {
  const side = angle <= 180 ? 1 : 0;
  const radius = 76 * Math.cos((angle * Math.PI) / 180);
  return (
    <svg viewBox="0 0 200 200" width="244" aria-hidden="true">
      <circle cx="100" cy="100" r="98" fill="#182146" />
      <circle cx="100" cy="100" r="76" fill="#343c5e" />
      <path
        fill="#ffdc8d"
        d={`M100 24 A76 76 0 0 ${side} 100 176 A${Math.abs(radius).toFixed(5)} 76 0 0 ${radius >= 0 ? 1 - side : side} 100 24`}
      />
    </svg>
  );
}
