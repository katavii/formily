import type React from 'react';

// 默认值常量
export const DEFAULT_VALUES = {
  FLEX_DIRECTION: 'row' as React.CSSProperties['flexDirection'],
  FLEX_JUSTIFY: 'flex-start' as React.CSSProperties['justifyContent'],
  FLEX_ALIGN: 'center' as React.CSSProperties['alignItems'],
  FLEX_WRAP: 'nowrap' as React.CSSProperties['flexWrap'],
  FLEX_GAP: 8,
  FLEX_PADDING: 16,
  FLEX_BORDER: 'none',
  FLEX_MIN_HEIGHT: 60,
  FLEX_BORDER_RADIUS: 4,
  CANVAS_TITLE: '表单设计器',
};

// 样式常量
export const STYLE_VALUES = {
  EMPTY_TEXT_COLOR: '#86909c',
  EMPTY_TEXT_SIZE: 12,
  EMPTY_TEXT_WEIGHT: 500,
  HOVER_BACKGROUND: 'rgba(64, 128, 255, 0.08)',
  TRANSITION: 'all 0.25s ease',
  ACTION_BUTTON_SIZE: 24,
  TITLE_INDICATOR_SIZE: 6,
  HINT_ICON_SIZE: 48,
};

// 文本常量
export const TEXT_CONTENT = {
  DRAG_HINT: '拖拽组件到这里',
  COPY_TOOLTIP: '复制组件',
  DELETE_TOOLTIP: '删除组件',
  EMPTY_CANVAS_HINT: '从左侧拖拽组件到这里开始设计表单',
  COPY_SUFFIX: '_copy',
};

// 拖拽配置常量
export const DRAG_CONFIG = {
  ACCEPT_TYPE: 'component',
  SHALLOW_DROP: true,
};
