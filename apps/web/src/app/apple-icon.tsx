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
          background: '#0a0a09',
          borderRadius: 40,
        }}
      >
        <svg width="124" height="124" viewBox="0 0 100 100" fill="#ffffff">
          <polygon points="18,12 34,27 34,73 18,88" />
          <polygon points="82,12 66,27 66,73 82,88" />
          <polygon points="38.5,58.5 66.5,35 66.5,48.5 38.5,72" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
