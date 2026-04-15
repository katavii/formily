import React from 'react';

import { ComponentType, type ComponentConfig } from '@/types';
import {
  AppstoreOutlined,
  BorderOutlined,
  CalendarOutlined,
  CheckCircleOutlined,
  CheckSquareOutlined,
  EditOutlined,
  FileTextOutlined,
  FontSizeOutlined,
  LineOutlined,
  NumberOutlined,
  SelectOutlined,
  UnorderedListOutlined,
} from '@ant-design/icons';

// 组件分类配置常量
export const CATEGORIES = {
  general: { label: '通用', key: 'general' },
  form: { label: '表单', key: 'form' },
} as const;

// 组件图标映射常量
export const ICON_MAP: Record<string, React.ReactNode> = {
  EditOutlined: React.createElement(EditOutlined),
  FileTextOutlined: React.createElement(FileTextOutlined),
  SelectOutlined: React.createElement(SelectOutlined),
  CheckCircleOutlined: React.createElement(CheckCircleOutlined),
  CheckSquareOutlined: React.createElement(CheckSquareOutlined),
  CalendarOutlined: React.createElement(CalendarOutlined),
  NumberOutlined: React.createElement(NumberOutlined),
  AppstoreOutlined: React.createElement(AppstoreOutlined),
  LineOutlined: React.createElement(LineOutlined),
  FontSizeOutlined: React.createElement(FontSizeOutlined),
  BorderOutlined: React.createElement(BorderOutlined),
  UnorderedListOutlined: React.createElement(UnorderedListOutlined),
};

// 尺寸选项常量
export const SIZE_OPTIONS = [
  { label: '小', value: 'small' },
  { label: '中', value: 'middle' },
  { label: '大', value: 'large' },
];

// 按钮类型选项常量
export const BUTTON_TYPE_OPTIONS = [
  { label: '主要', value: 'primary' },
  { label: '次要', value: 'default' },
  { label: '虚线', value: 'dashed' },
  { label: '文本', value: 'text' },
  { label: '链接', value: 'link' },
];

// 文本位置选项常量
export const TEXT_ORIENTATION_OPTIONS = [
  { label: '左侧', value: 'left' },
  { label: '中间', value: 'center' },
  { label: '右侧', value: 'right' },
];

// 字体粗细选项常量
export const FONT_WEIGHT_OPTIONS = [
  { label: '正常', value: 'normal' },
  { label: '粗体', value: 'bold' },
];

// Flex 对齐选项常量
export const FLEX_DIRECTION_OPTIONS = [
  { label: '水平', value: 'row' },
  { label: '垂直', value: 'column' },
];

export const FLEX_JUSTIFY_OPTIONS = [
  { label: '起始', value: 'flex-start' },
  { label: '居中', value: 'center' },
  { label: '末尾', value: 'flex-end' },
  { label: '两端对齐', value: 'space-between' },
  { label: '环绕对齐', value: 'space-around' },
  { label: '平均分布', value: 'space-evenly' },
];

export const FLEX_ALIGN_OPTIONS = [
  { label: '起始', value: 'flex-start' },
  { label: '居中', value: 'center' },
  { label: '末尾', value: 'flex-end' },
  { label: '拉伸', value: 'stretch' },
];

export const FLEX_WRAP_OPTIONS = [
  { label: '不换行', value: 'nowrap' },
  { label: '换行', value: 'wrap' },
];

// 默认选项数据常量
export const DEFAULT_SELECT_OPTIONS = [
  { label: '选项1', value: '值1' },
  { label: '选项2', value: '值2' },
];

// 组件配置常量
export const COMPONENT_CONFIGS: ComponentConfig[] = [
  // 组件配置
  {
    type: ComponentType.PRO_FORM_TEXT,
    label: '文本',
    icon: 'EditOutlined',
    category: 'form',
    defaultProps: {
      placeholder: '请输入',
      width: 'md',
      allowClear: true,
    },
    configSchema: [
      { key: 'placeholder', label: '占位文本', type: 'input', defaultValue: '请输入' },
      {
        key: 'width',
        label: '宽度',
        type: 'select',
        options: [
          { label: '小', value: 'sm' },
          { label: '中', value: 'md' },
          { label: '大', value: 'lg' },
          { label: '超大', value: 'xl' },
        ],
        defaultValue: 'md',
      },
      { key: 'allowClear', label: '允许清除', type: 'switch', defaultValue: true },
    ],
  },
  {
    type: ComponentType.PRO_FORM_TEXTAREA,
    label: '多行文本',
    icon: 'FileTextOutlined',
    category: 'form',
    defaultProps: {
      placeholder: '请输入',
      width: 'md',
      rows: 4,
      allowClear: true,
    },
    configSchema: [
      { key: 'placeholder', label: '占位文本', type: 'input', defaultValue: '请输入' },
      {
        key: 'width',
        label: '宽度',
        type: 'select',
        options: [
          { label: '小', value: 'sm' },
          { label: '中', value: 'md' },
          { label: '大', value: 'lg' },
          { label: '超大', value: 'xl' },
        ],
        defaultValue: 'md',
      },
      { key: 'rows', label: '行数', type: 'number', defaultValue: 4 },
      { key: 'allowClear', label: '允许清除', type: 'switch', defaultValue: true },
    ],
  },
  {
    type: ComponentType.PRO_FORM_SELECT,
    label: '下拉选择',
    icon: 'SelectOutlined',
    category: 'form',
    defaultProps: {
      placeholder: '请选择',
      width: 'md',
      options: DEFAULT_SELECT_OPTIONS,
      allowClear: true,
    },
    configSchema: [
      { key: 'placeholder', label: '占位文本', type: 'input', defaultValue: '请选择' },
      {
        key: 'width',
        label: '宽度',
        type: 'select',
        options: [
          { label: '小', value: 'sm' },
          { label: '中', value: 'md' },
          { label: '大', value: 'lg' },
          { label: '超大', value: 'xl' },
        ],
        defaultValue: 'md',
      },
      { key: 'allowClear', label: '允许清除', type: 'switch', defaultValue: true },
    ],
  },
  {
    type: ComponentType.PRO_FORM_RADIO,
    label: '单选框',
    icon: 'CheckCircleOutlined',
    category: 'form',
    defaultProps: {
      options: DEFAULT_SELECT_OPTIONS,
    },
    configSchema: [],
  },
  {
    type: ComponentType.PRO_FORM_CHECKBOX,
    label: '多选框',
    icon: 'CheckSquareOutlined',
    category: 'form',
    defaultProps: {
      options: DEFAULT_SELECT_OPTIONS,
    },
    configSchema: [],
  },
  {
    type: ComponentType.PRO_FORM_DATE,
    label: '日期选择',
    icon: 'CalendarOutlined',
    category: 'form',
    defaultProps: {
      placeholder: '请选择日期',
      width: 'md',
      allowClear: true,
      showTime: false,
    },
    configSchema: [
      { key: 'placeholder', label: '占位文本', type: 'input', defaultValue: '请选择日期' },
      {
        key: 'width',
        label: '宽度',
        type: 'select',
        options: [
          { label: '小', value: 'sm' },
          { label: '中', value: 'md' },
          { label: '大', value: 'lg' },
          { label: '超大', value: 'xl' },
        ],
        defaultValue: 'md',
      },
      { key: 'showTime', label: '显示时间', type: 'switch', defaultValue: false },
      { key: 'allowClear', label: '允许清除', type: 'switch', defaultValue: true },
    ],
  },
  {
    type: ComponentType.PRO_FORM_DATE_RANGE,
    label: '日期范围',
    icon: 'CalendarOutlined',
    category: 'form',
    defaultProps: {
      placeholder: ['开始日期', '结束日期'],
      width: 'md',
      allowClear: true,
      showTime: false,
    },
    configSchema: [
      {
        key: 'width',
        label: '宽度',
        type: 'select',
        options: [
          { label: '小', value: 'sm' },
          { label: '中', value: 'md' },
          { label: '大', value: 'lg' },
          { label: '超大', value: 'xl' },
        ],
        defaultValue: 'md',
      },
      { key: 'showTime', label: '显示时间', type: 'switch', defaultValue: false },
      { key: 'allowClear', label: '允许清除', type: 'switch', defaultValue: true },
    ],
  },
  {
    type: ComponentType.PRO_FORM_DIGIT,
    label: '数字输入',
    icon: 'NumberOutlined',
    category: 'form',
    defaultProps: {
      placeholder: '请输入数字',
      width: 'md',
      min: 0,
      allowClear: true,
    },
    configSchema: [
      { key: 'placeholder', label: '占位文本', type: 'input', defaultValue: '请输入数字' },
      {
        key: 'width',
        label: '宽度',
        type: 'select',
        options: [
          { label: '小', value: 'sm' },
          { label: '中', value: 'md' },
          { label: '大', value: 'lg' },
          { label: '超大', value: 'xl' },
        ],
        defaultValue: 'md',
      },
      { key: 'min', label: '最小值', type: 'number' },
      { key: 'max', label: '最大值', type: 'number' },
      { key: 'step', label: '步长', type: 'number', defaultValue: 1 },
      { key: 'allowClear', label: '允许清除', type: 'switch', defaultValue: true },
    ],
  },
  {
    type: ComponentType.PRO_FORM_SWITCH,
    label: '开关',
    icon: 'CheckSquareOutlined',
    category: 'form',
    defaultProps: {
      checkedChildren: '开启',
      unCheckedChildren: '关闭',
    },
    configSchema: [
      { key: 'checkedChildren', label: '开启文本', type: 'input', defaultValue: '开启' },
      { key: 'unCheckedChildren', label: '关闭文本', type: 'input', defaultValue: '关闭' },
    ],
  },
  {
    type: ComponentType.PRO_FORM_GROUP,
    label: '组合',
    icon: 'BorderOutlined',
    category: 'form',
    defaultProps: {
      title: '组合标题',
      gap: 8,
    },
    configSchema: [{ key: 'gap', label: '内容间距', type: 'number', defaultValue: 8 }],
  },
  {
    type: ComponentType.PRO_FORM_LIST,
    label: '动态列表',
    icon: 'UnorderedListOutlined',
    category: 'form',
    defaultProps: {
      name: 'list',
      label: '列表项',
      displayMode: 'ghost',
      alwaysShowItemLabel: true,
      creatorButtonProps: { creatorButtonText: '新增一行' },
    },
    configSchema: [
      {
        key: 'displayMode',
        label: '展示方式',
        type: 'select',
        options: [
          { label: 'Ghost', value: 'ghost' },
          { label: '卡片', value: 'card' },
        ],
        defaultValue: 'ghost',
      },
      { key: 'alwaysShowItemLabel', label: '始终显示项标签', type: 'switch', defaultValue: true },
      { key: 'creatorButtonText', label: '新增按钮文案', type: 'input', defaultValue: '新增一行' },
      { key: 'min', label: '最少行数', type: 'number' },
      { key: 'max', label: '最多行数', type: 'number' },
    ],
  },
  // 展示组件
  // {
  //   type: ComponentType.BUTTON,
  //   label: '按钮',
  //   icon: 'AppstoreOutlined',
  //   category: 'general',
  //   defaultProps: {
  //     text: '按钮',
  //     type: 'primary',
  //     size: 'middle',
  //   },
  //   configSchema: [
  //     { key: 'text', label: '按钮文本', type: 'input', defaultValue: '按钮' },
  //     {
  //       key: 'type',
  //       label: '按钮类型',
  //       type: 'select',
  //       options: BUTTON_TYPE_OPTIONS,
  //       defaultValue: 'primary',
  //     },
  //     {
  //       key: 'size',
  //       label: '尺寸',
  //       type: 'select',
  //       options: SIZE_OPTIONS,
  //       defaultValue: 'middle',
  //     },
  //   ],
  // },
  {
    type: ComponentType.DIVIDER,
    label: '分割线',
    icon: 'LineOutlined',
    category: 'general',
    defaultProps: {
      text: '分割线',
      orientation: 'center',
    },
    configSchema: [
      { key: 'text', label: '分割线文本', type: 'input' },
      {
        key: 'orientation',
        label: '文本位置',
        type: 'select',
        options: TEXT_ORIENTATION_OPTIONS,
        defaultValue: 'center',
      },
    ],
  },
  {
    type: ComponentType.TEXT,
    label: '文本',
    icon: 'FontSizeOutlined',
    category: 'general',
    defaultProps: {
      text: '文本内容',
      fontSize: 14,
      color: '#000',
      marginTop: 0,
      marginRight: 0,
      marginBottom: 0,
      marginLeft: 0,
    },
    configSchema: [
      { key: 'text', label: '文本内容', type: 'textarea', defaultValue: '文本内容' },
      { key: 'fontSize', label: '字体大小', type: 'number', defaultValue: 14 },
      { key: 'color', label: '字体颜色', type: 'color', defaultValue: '#000' },
      {
        key: 'fontWeight',
        label: '字体粗细',
        type: 'select',
        options: FONT_WEIGHT_OPTIONS,
        defaultValue: 'normal',
      },
      { key: 'marginTop', label: '上边距', type: 'number', defaultValue: 0 },
      { key: 'marginRight', label: '右边距', type: 'number', defaultValue: 0 },
      { key: 'marginBottom', label: '下边距', type: 'number', defaultValue: 0 },
      { key: 'marginLeft', label: '左边距', type: 'number', defaultValue: 0 },
    ],
  },
  // 布局组件
  {
    type: ComponentType.FLEX_CONTAINER,
    label: 'Flex容器',
    icon: 'BorderOutlined',
    category: 'general',
    defaultProps: {
      direction: 'row',
      justify: 'flex-start',
      align: 'center',
      wrap: 'nowrap',
      gap: 8,
      padding: 16,
      border: '1px dashed #d9d9d9',
      minHeight: 60,
    },
    configSchema: [
      {
        key: 'direction',
        label: '排列方向',
        type: 'select',
        options: FLEX_DIRECTION_OPTIONS,
        defaultValue: 'row',
      },
      {
        key: 'justify',
        label: '主轴对齐',
        type: 'select',
        options: FLEX_JUSTIFY_OPTIONS,
        defaultValue: 'flex-start',
      },
      {
        key: 'align',
        label: '交叉轴对齐',
        type: 'select',
        options: FLEX_ALIGN_OPTIONS,
        defaultValue: 'center',
      },
      {
        key: 'wrap',
        label: '换行',
        type: 'select',
        options: FLEX_WRAP_OPTIONS,
        defaultValue: 'nowrap',
      },
      { key: 'gap', label: '间距', type: 'number', defaultValue: 8 },
      { key: 'padding', label: '内边距', type: 'number', defaultValue: 16 },
    ],
  },
];
