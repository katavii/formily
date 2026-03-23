import type React from 'react';

import { ComponentType } from '@/types';

// 默认属性值常量
export const DEFAULT_VALUES = {
  BUTTON_TEXT: '按钮',
  TEXT_CONTENT: '文本内容',
  TEXT_FONT_SIZE: 14,
  TEXT_COLOR: '#000',
  TEXT_FONT_WEIGHT: 'normal' as React.CSSProperties['fontWeight'],
  FLEX_DIRECTION: 'row' as React.CSSProperties['flexDirection'],
  FLEX_JUSTIFY: 'flex-start' as React.CSSProperties['justifyContent'],
  FLEX_ALIGN: 'center' as React.CSSProperties['alignItems'],
  FLEX_WRAP: 'nowrap' as React.CSSProperties['flexWrap'],
  FLEX_GAP: 8,
  FLEX_PADDING: 16,
  FLEX_BORDER: '1px dashed #d9d9d9',
  FLEX_MIN_HEIGHT: 60,
  FLEX_BORDER_RADIUS: 4,
};

// 样式配置常量
export const STYLE_CONFIG = {
  SELECT_WIDTH: '100%',
  INPUT_NUMBER_WIDTH: '100%',
  EMPTY_COLOR: '#999',
  EMPTY_FONT_SIZE: 12,
  FORM_ITEM_MARGIN_BOTTOM: 16,
};

// 提示文本常量
export const HINT_TEXTS = {
  DRAG_COMPONENTS_HERE: '拖拽组件到这里',
  UNKNOWN_COMPONENT: '未知组件类型',
};

// 不需要表单项包装的组件类型常量
export const NON_FORM_ITEM_COMPONENTS = [
  ComponentType.BUTTON,
  ComponentType.DIVIDER,
  ComponentType.TEXT,
  ComponentType.FLEX_CONTAINER,
  // ProForm 组件不需要额外的 Form.Item 包装
  ComponentType.PRO_FORM_GROUP,
  ComponentType.PRO_FORM_LIST,
];
