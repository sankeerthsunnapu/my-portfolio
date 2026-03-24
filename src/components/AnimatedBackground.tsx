'use client'

export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Animated grid */}
      <div className="absolute inset-0 animated-grid opacity-100" />

      {/* Radial gradient overlays */}
      <div className="absolute inset-0 bg-gradient-radial from-indigo-950/30 via-transparent to-transparent" />

      {/* Top hero glow */}
      <div className="absolute top-0 inset-x-0 h-[600px] bg-gradient-to-b from-indigo-950/40 via-transparent to-transparent" />

      {/* Large ambient orbs */}
      <div
        className="absolute rounded-full blur-[120px] opacity-20"
        style={{
          width: 600,
          height: 600,
          top: '-100px',
          left: '-150px',
          background: 'radial-gradient(circle, rgba(99,102,241,0.5) 0%, transparent 70%)',
          animation: 'float 12s ease-in-out infinite',
        }}
      />
      <div
        className="absolute rounded-full blur-[120px] opacity-15"
        style={{
          width: 500,
          height: 500,
          top: '40%',
          right: '-100px',
          background: 'radial-gradient(circle, rgba(139,92,246,0.5) 0%, transparent 70%)',
          animation: 'float 16s ease-in-out infinite reverse',
          animationDelay: '3s',
        }}
      />
      <div
        className="absolute rounded-full blur-[100px] opacity-10"
        style={{
          width: 400,
          height: 400,
          bottom: '10%',
          left: '30%',
          background: 'radial-gradient(circle, rgba(6,182,212,0.5) 0%, transparent 70%)',
          animation: 'float 20s ease-in-out infinite',
          animationDelay: '6s',
        }}
      />

      {/* Noise overlay for texture */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  )
}
