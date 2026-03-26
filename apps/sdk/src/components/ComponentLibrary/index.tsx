/* eslint-disable @typescript-eslint/ban-ts-comment */
import { Input, theme } from 'antd';
import React, { useState } from 'react';
import { useDrag } from 'react-dnd';

import { Collapse, Panel } from '@/components/CollapsePanel';
import { antdCls } from '@/theme';
import type { ComponentConfig } from '@/types';
import { SearchOutlined } from '@ant-design/icons';

import { CATEGORIES, COMPONENT_CONFIGS, ICON_MAP } from './constants';

// 可拖拽的组件项
interface DraggableComponentProps {
  config: ComponentConfig;
}

// 拖拽手柄 SVG icon（六点网格）
const DragHandleIcon = ({ color }: { color: string }) => (
  <svg width='10' height='14' viewBox='0 0 10 14' fill='none' xmlns='http://www.w3.org/2000/svg'>
    <circle cx='2.5' cy='2.5' r='1.5' fill={color} />
    <circle cx='7.5' cy='2.5' r='1.5' fill={color} />
    <circle cx='2.5' cy='7' r='1.5' fill={color} />
    <circle cx='7.5' cy='7' r='1.5' fill={color} />
    <circle cx='2.5' cy='11.5' r='1.5' fill={color} />
    <circle cx='7.5' cy='11.5' r='1.5' fill={color} />
  </svg>
);

const DraggableComponent: React.FC<DraggableComponentProps> = ({ config }) => {
  const { token } = theme.useToken();
  const [{ isDragging }, drag] = useDrag({
    type: 'component',
    item: { type: config.type },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  return (
    <div
      ref={drag}
      css={[
        {
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          padding: '0 10px 0 12px',
          height: '34px',
          // @ts-expect-error
          borderBottom: `1px solid ${token.colorBorderLight}`,
          cursor: 'grab',
          transition: 'background-color 0.15s ease',
          background: token.colorBgContainer,
          gap: '8px',
          // 拖拽手柄默认隐藏，hover 时显示
          '& .drag-handle': {
            opacity: 0,
            transition: 'opacity 0.15s ease',
          },
          '&:hover': {
            '& .drag-handle': { opacity: 1 },
            '& .comp-label': { color: token.colorText },
          },
          '&:active': {
            cursor: 'grabbing',
            backgroundColor: token.colorPrimaryBgHover,
          },
        },
        isDragging && { opacity: 0.4 },
      ]}
      style={{ opacity: isDragging ? 0.4 : 1 }}
    >
      {/* 组件类型图标 */}
      <div
        css={{
          fontSize: '13px',
          color: token.colorPrimary,
          display: 'flex',
          alignItems: 'center',
          flexShrink: 0,
          width: '16px',
          justifyContent: 'center',
        }}
      >
        {ICON_MAP[config.icon]}
      </div>

      {/* 组件名称 */}
      <div
        className='comp-label'
        css={{
          flex: 1,
          fontSize: '12px',
          color: token.colorTextSecondary,
          lineHeight: 1,
          fontWeight: 400,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          transition: 'color 0.15s ease',
        }}
      >
        {config.label}
      </div>

      {/* 拖拽手柄 */}
      <div
        className='drag-handle'
        css={{
          display: 'flex',
          alignItems: 'center',
          flexShrink: 0,
          cursor: 'grab',
        }}
      >
        <DragHandleIcon color={token.colorTextQuaternary} />
      </div>
    </div>
  );
};

export const ComponentLibrary: React.FC = () => {
  const { token } = theme.useToken();
  const [searchValue, setSearchValue] = useState('');

  const categorizedComponents = Object.keys(CATEGORIES).reduce(
    (acc, categoryKey) => {
      acc[categoryKey] = COMPONENT_CONFIGS.filter((config) => config.category === categoryKey);
      return acc;
    },
    {} as Record<string, ComponentConfig[]>
  );

  const filteredCategories = Object.entries(CATEGORIES).reduce(
    (acc, [key, category]) => {
      const items = (categorizedComponents[key] || []).filter(
        (config) => !searchValue || config.label.toLowerCase().includes(searchValue.toLowerCase())
      );
      if (items.length > 0) acc[key] = { category, items };
      return acc;
    },
    {} as Record<
      string,
      { category: { label: string; key: string }; items: typeof COMPONENT_CONFIGS }
    >
  );

  return (
    <div
      css={{
        height: '100%',
        backgroundColor: token.colorBgContainer,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* 头部 + 搜索框合并区域 */}
      <div
        css={{
          flexShrink: 0,
          borderBottom: `1px solid ${token.colorBorderSecondary}`,
        }}
      >
        <div
          css={{
            display: 'flex',
            height: '40px',
            alignItems: 'center',
            paddingInline: '12px',
            borderBottom: `1px solid ${token.colorBorderSecondary}`,
          }}
        >
          <span
            css={{
              fontSize: '12px',
              fontWeight: 500,
              letterSpacing: '0.02em',
              flex: 1,
            }}
          >
            组件库
          </span>
          {/* 组件数量 badge */}
          <span
            css={{
              fontSize: '11px',
              color: token.colorTextTertiary,
              background: token.colorBgElevated,
              border: `1px solid ${token.colorBorderSecondary}`,
              padding: '1px 6px',
              borderRadius: '2px',
            }}
          >
            {COMPONENT_CONFIGS.length}
          </span>
        </div>
        <div css={{ padding: '7px 10px' }}>
          <Input
            placeholder='搜索组件...'
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            prefix={<SearchOutlined css={{ color: token.colorTextTertiary, fontSize: '12px' }} />}
            css={{
              width: '100%',
              fontSize: '12px',
              height: '26px',
              background: token.colorBgElevated,
              border: `1px solid ${token.colorBorderSecondary}`,
              borderRadius: `${token.borderRadius}px`,
              '&:hover, &:focus-within': {
                borderColor: token.colorPrimary,
                background: token.colorBgContainer,
              },
              [antdCls('input')]: {
                background: 'transparent',
                fontSize: '12px',
                color: token.colorText,
              },
            }}
          />
        </div>
      </div>

      {/* 分类列表 */}
      <div
        css={{
          flex: 1,
          overflowY: 'auto',
          overflowX: 'hidden',
          paddingBottom: 24,
          '&::-webkit-scrollbar': { width: '3px' },
          '&::-webkit-scrollbar-track': { background: 'transparent' },
          '&::-webkit-scrollbar-thumb': { background: token.colorBorder },
          '&::-webkit-scrollbar-thumb:hover': { background: token.colorTextTertiary },
        }}
      >
        <Collapse css={{ background: 'transparent', border: 'none' }}>
          {Object.entries(filteredCategories).map(([key, { category, items }]) => (
            <Panel header={category.label} key={key} defaultExpanded={key === 'form'}>
              <div css={{ display: 'flex', flexDirection: 'column' }}>
                {items.map((config) => (
                  <DraggableComponent key={config.type} config={config} />
                ))}
              </div>
            </Panel>
          ))}
        </Collapse>
      </div>
    </div>
  );
};
