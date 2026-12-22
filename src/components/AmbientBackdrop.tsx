const MOTES = [
  { left: '8%', top: '72%', dur: '16s', delay: '0s', size: 2 },
  { left: '19%', top: '88%', dur: '19s', delay: '2s', size: 3 },
  { left: '31%', top: '65%', dur: '14s', delay: '4s', size: 2 },
  { left: '47%', top: '82%', dur: '17s', delay: '1s', size: 2.5 },
  { left: '62%', top: '76%', dur: '15s', delay: '3.5s', size: 2 },
  { left: '74%', top: '90%', dur: '20s', delay: '0.8s', size: 3 },
  { left: '86%', top: '69%', dur: '18s', delay: '5s', size: 2 },
  { left: '92%', top: '84%', dur: '16s', delay: '2.4s', size: 2 },
];

export function AmbientBackdrop() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Warm radial candle vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 55% at 50% 10%, rgba(217, 182, 117, 0.08), transparent 65%), radial-gradient(ellipse 50% 45% at 80% 90%, rgba(184, 74, 94, 0.06), transparent 70%)',
        }}
      />
      {/* Soft static golden dust glints */}
      {MOTES.map((mote, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-[#E9CE99]/35"
          style={{
            left: mote.left,
            top: mote.top,
            width: `${mote.size}px`,
            height: `${mote.size}px`,
          }}
        />
      ))}
      {/* Subtle 35mm cinema edge vignette */}
      <div className="cinema-grain absolute inset-0" />
    </div>
  );
}
