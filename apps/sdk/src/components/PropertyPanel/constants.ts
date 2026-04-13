import { ComponentType } from '@/types';

// 表单布局选项常量
export const FORM_LAYOUT_OPTIONS = [
  { label: '水平布局', value: 'horizontal' },
  { label: '垂直布局', value: 'vertical' },
];

// 标签对齐选项常量
export const LABEL_ALIGN_OPTIONS = [
  { label: '左对齐', value: 'left' },
  { label: '右对齐', value: 'right' },
];

// 组件尺寸选项常量
export const COMPONENT_SIZE_OPTIONS = [
  { label: '小', value: 'small' },
  { label: '中', value: 'middle' },
  { label: '大', value: 'large' },
];

// 默认选项模板常量
export const DEFAULT_OPTION_TEMPLATE = {
  labelPrefix: '选项',
  valuePrefix: '值',
};

// 表单字段常量
export const FORM_FIELD_LABELS = {
  FORM_TITLE: '表单标题',
  FORM_DESCRIPTION: '表单描述',
  FORM_LAYOUT: '表单布局',
  LABEL_ALIGN: '标签对齐',
  COMPONENT_SIZE: '组件尺寸',
  LABEL_COL: '标签宽度',
  WRAPPER_COL: '控件宽度',
  COMPONENT_LABEL: '组件标签',
  FIELD_NAME: '字段名称',
  GROUP_TITLE: '组合标题',
  OPTIONS_CONFIG: '选项配置',
  DEFAULT_VALUE: '默认值',
  VALIDATION_RULES: '验证规则',
  REQUIRED: '必填',
  OPTION_LABEL: '选项标签',
  OPTION_VALUE: '选项值',
};

// 占位符文本常量
export const PLACEHOLDER_TEXTS = {
  FORM_TITLE: '请输入表单标题',
  FORM_DESCRIPTION: '请输入表单描述',
  COMPONENT_LABEL: '请输入组件标签',
  FIELD_NAME: '请输入字段名称',
  SELECT_PLACEHOLDER: '请选择',
  DEFAULT_VALUE_PLACEHOLDER: '不设置',
  OPTION_LABEL: '选项标签',
  OPTION_VALUE: '选项值',
};

// 需要选项配置的组件类型常量
export const OPTION_CONFIGURABLE_COMPONENTS = [
  ComponentType.PRO_FORM_SELECT,
  ComponentType.PRO_FORM_RADIO,
  ComponentType.PRO_FORM_CHECKBOX,
];

/** 支持配置选项默认值（单选）的组件 */
export const DEFAULT_VALUE_OPTION_COMPONENTS = [
  ComponentType.PRO_FORM_SELECT,
  ComponentType.PRO_FORM_RADIO,
];

// 不显示必填配置的组件类型常量（如组合、布局容器、开关等）
export const NO_REQUIRED_CONFIG_COMPONENTS = [
  ComponentType.PRO_FORM_GROUP,
  ComponentType.PRO_FORM_LIST,
  ComponentType.PRO_FORM_SWITCH,
  ComponentType.FLEX_CONTAINER,
  ComponentType.BUTTON,
  ComponentType.DIVIDER,
  ComponentType.TEXT,
];

// 验证规则消息常量
export const VALIDATION_MESSAGES = {
  REQUIRED: '此字段为必填项',
};

// 按钮文本常量
export const BUTTON_TEXTS = {
  ADD_OPTION: '添加选项',
};

/** 选项未填完整时点击「添加选项」的 toast 文案 */
export const OPTION_EDITOR_MESSAGES = {
  INCOMPLETE_BEFORE_ADD: '请先填写完整已有选项的标签和取值',
};

// 宽度预设选项（用于 select）
export const WIDTH_PRESET_OPTIONS = [
  { label: '小', value: 'sm' },
  { label: '中', value: 'md' },
  { label: '大', value: 'lg' },
  { label: '超大', value: 'xl' },
];

// 宽度自定义模式的 select 值
export const WIDTH_CUSTOM_VALUE = '__custom__';
