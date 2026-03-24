import { theme } from 'antd';
import React, { useState, type ReactNode } from 'react';

import { DownOutlined } from '@ant-design/icons';

interface CollapsePanelProps {
  header: ReactNode;
  children: ReactNode;
  defaultExpanded?: boolean;
  className?: string;
}

export const CollapsePanel: React.FC<CollapsePanelProps> = ({
  header,
  children,
  defaultExpanded = false,
  className = '',
}) => {
  const { token } = theme.useToken();
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  const handleToggle = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div
      css={{
        border: 'none',
        background: 'transparent',
        marginBottom: 0,
      }}
      className={className}
    >
      <div
        css={{
          padding: '6px 12px',
          fontSize: '12px',
          fontWeight: 500,
          color: token.colorTextSecondary,
          letterSpacing: '0.04em',
          borderBottom: `1px solid ${token.colorBorderSecondary}`,
          cursor: 'pointer',
          userSelect: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          transition: 'color 0.15s ease',
          '&:hover': {
            color: token.colorTextTertiary,
          },
        }}
        onClick={handleToggle}
      >
        <span>{header}</span>
        <span
          css={{
            fontSize: '9px',
            color: 'inherit',
            display: 'flex',
            alignItems: 'center',
            transition: 'transform 0.15s ease',
            transform: isExpanded ? 'rotate(0deg)' : 'rotate(-90deg)',
          }}
        >
          <DownOutlined />
        </span>
      </div>

      <div
        css={[
          {
            background: 'transparent',
            border: 'none',
            maxHeight: 0,
            overflow: 'hidden',
            transition: 'max-height 0.2s ease-out',
          },
          isExpanded && {
            maxHeight: '2000px',
            transition: 'max-height 0.3s ease-in',
          },
        ]}
      >
        <div css={{ background: 'transparent', border: 'none' }}>{children}</div>
      </div>
    </div>
  );
};

interface CollapseProps {
  children: ReactNode;
  activeKey?: string[];
  onChange?: (activeKey: string[]) => void;
  ghost?: boolean;
  size?: 'small' | 'middle' | 'large';
  className?: string;
  css?: Record<string, string>;
}

interface CollapseItemProps {
  header: ReactNode;
  children: ReactNode;
  key?: string;
  className?: string;
  defaultExpanded?: boolean;
}

export const CollapseItem: React.FC<CollapseItemProps> = ({
  header,
  children,
  className = '',
  defaultExpanded = false,
}) => {
  return (
    <CollapsePanel header={header} defaultExpanded={defaultExpanded} className={className}>
      {children}
    </CollapsePanel>
  );
};

export const Collapse: React.FC<CollapseProps> = ({ children, activeKey, className = '' }) => {
  return (
    <div css={{ background: 'transparent', border: 'none' }} className={className}>
      {React.Children.map(children, (child) => {
        if (React.isValidElement<CollapseItemProps>(child)) {
          const keyStr = String(child.key ?? '');
          const expanded =
            activeKey !== undefined
              ? activeKey.includes(keyStr)
              : (child.props.defaultExpanded ?? false);
          return React.cloneElement(child, {
            ...child.props,
            defaultExpanded: expanded,
          });
        }
        return child;
      })}
    </div>
  );
};

// 为了保持与 Antd 的兼容性，导出 Panel
export const Panel = CollapseItem;
