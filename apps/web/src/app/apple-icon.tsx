import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#111110',
          borderRadius: 40,
          position: 'relative',
          fontFamily: 'Georgia, serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            color: '#ffffff',
            fontSize: 108,
            fontWeight: 700,
            lineHeight: 1,
            letterSpacing: '-0.04em',
          }}
        >
          <span>I</span>
          <span
            style={{
              width: 22,
              height: 22,
              borderRadius: '50%',
              background: '#0d9488',
              marginLeft: 10,
              marginBottom: 14,
            }}
          />
        </div>
      </div>
    ),
    { ...size },
  );
}
