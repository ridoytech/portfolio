import { ImageResponse } from 'next/og';

export const alt = 'Irfan Hasan — Full-Stack Software & Applied AI Engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#ffffff',
          backgroundImage:
            'linear-gradient(to right, rgba(17,17,16,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,17,16,0.045) 1px, transparent 1px)',
          backgroundSize: '42px 42px',
          padding: '64px 72px',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        {/* Top brand row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                background: '#111110',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                fontSize: 28,
                fontFamily: 'Georgia, serif',
                fontWeight: 700,
              }}
            >
              I.
            </div>
            <span style={{ fontSize: 26, fontWeight: 600, color: '#111110', letterSpacing: '-0.02em' }}>
              irfanhasan.xyz
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 20px',
              borderRadius: 999,
              border: '1px solid #99f6e4',
              background: '#f0fdfa',
              color: '#0f766e',
              fontSize: 18,
              fontWeight: 600,
            }}
          >
            <div style={{ width: 9, height: 9, borderRadius: '50%', background: '#0d9488' }} />
            Available for projects
          </div>
        </div>

        {/* Main headline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div
            style={{
              fontFamily: 'Georgia, serif',
              fontSize: 82,
              lineHeight: 0.98,
              letterSpacing: '-0.025em',
              color: '#111110',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <span>Irfan Hasan</span>
            <span style={{ fontStyle: 'italic', color: '#0f766e' }}>
              Full-Stack &amp; Applied AI.
            </span>
          </div>
          <p style={{ fontSize: 26, color: '#5f5e59', maxWidth: 880, margin: 0, lineHeight: 1.4 }}>
            Calm, resilient web platforms, NestJS APIs, PostgreSQL architecture &amp; trustworthy AI workflows.
          </p>
        </div>

        {/* Bottom stack strip */}
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          {['Next.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'Supabase', 'Applied AI'].map((item) => (
            <div
              key={item}
              style={{
                padding: '10px 20px',
                borderRadius: 999,
                background: '#111110',
                color: '#ffffff',
                fontSize: 17,
                fontWeight: 500,
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
