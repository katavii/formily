import { theme } from 'antd';
import React from 'react';

interface CanvasHeaderProps {
  title?: string;
}

const CanvasHeader: React.FC<CanvasHeaderProps> = ({ title }) => {
  const { token } = theme.useToken();

  return (
    <div
      css={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '40px',
        background: token.colorBgContainer,
        borderBottom: `1px solid ${token.colorBorderSecondary}`,
        padding: `0 12px`,
        flexShrink: 0,
      }}
    >
      <div
        css={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <span
          css={{
            fontSize: '12px',
            fontWeight: 600,
            color: token.colorTextTertiary,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
          }}
        >
          画布
        </span>
        {title && (
          <>
            <span css={{ color: token.colorBorderSecondary, fontSize: '12px' }}>/</span>
            <span
              css={{
                fontSize: '12px',
                color: token.colorTextSecondary,
                fontWeight: 500,
              }}
            >
              {title}
            </span>
          </>
        )}
      </div>
      <div
        css={{
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
        }}
      >
        {/* 三个 macOS 风格状态点 */}
        {['#ef4444', '#f59e0b', '#22c55e'].map((color, i) => (
          <span
            key={i}
            css={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: color,
              opacity: 0.5,
              display: 'inline-block',
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default CanvasHeader;
