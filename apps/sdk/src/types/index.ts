import type React from 'react';

// 表单组件类型定义
export interface FormComponent {
  id: string;
  type: ComponentType;
  label: string;
  /** 字段名称，支持点分隔路径如 asset.service.fee-table，会转为 ["asset","service","fee-table"] */
  name: string | string[];
  props: ComponentProps;
  rules?: FormRule[];
  style?: React.CSSProperties;
  children?: FormComponent[]; // 支持容器组件嵌套子组件
}

// ---- 各组件 props 类型 ----

export interface SelectOption {
  label: string;
  value: string | number;
}

export interface ProFormTextProps {
  placeholder?: string;
  width?: ProFormWidth;
  allowClear?: boolean;
  [key: string]: unknown;
}

export interface ProFormTextAreaProps {
  placeholder?: string;
  width?: ProFormWidth;
  rows?: number;
  allowClear?: boolean;
  [key: string]: unknown;
}

export interface ProFormSelectProps {
  placeholder?: string;
  width?: ProFormWidth;
  allowClear?: boolean;
  options?: SelectOption[];
  /** 表单项初始值，须与某一项 option.value 一致 */
  initialValue?: string | number;
  [key: string]: unknown;
}

export interface ProFormRadioProps {
  options?: SelectOption[];
  /** 表单项初始值，须与某一项 option.value 一致 */
  initialValue?: string | number;
  [key: string]: unknown;
}

export interface ProFormCheckboxProps {
  options?: SelectOption[];
  [key: string]: unknown;
}

export interface ProFormDateProps {
  placeholder?: string;
  width?: ProFormWidth;
  allowClear?: boolean;
  showTime?: boolean;
  [key: string]: unknown;
}

export interface ProFormDateRangeProps {
  placeholder?: [string, string];
  width?: ProFormWidth;
  allowClear?: boolean;
  showTime?: boolean;
  [key: string]: unknown;
}

export interface ProFormDigitProps {
  placeholder?: string;
  width?: ProFormWidth;
  min?: number;
  max?: number;
  step?: number;
  allowClear?: boolean;
  [key: string]: unknown;
}

export interface ProFormSwitchProps {
  checkedChildren?: string;
  unCheckedChildren?: string;
  /** 表单项初始开关状态；未设置时由表单/预览逻辑决定默认展示 */
  initialValue?: boolean;
  [key: string]: unknown;
}

export interface ProFormGroupProps {
  title?: string;
  gap?: number;
  [key: string]: unknown;
}

export interface ProFormListProps {
  name?: string;
  label?: string;
  displayMode?: 'ghost' | 'card';
  alwaysShowItemLabel?: boolean;
  creatorButtonText?: string;
  creatorButtonProps?: {
    creatorButtonText?: string;
    [key: string]: unknown;
  };
  min?: number;
  max?: number;
  gap?: number;
  [key: string]: unknown;
}

export interface ButtonProps {
  text?: string;
  type?: 'primary' | 'default' | 'dashed' | 'text' | 'link';
  size?: 'small' | 'middle' | 'large';
  [key: string]: unknown;
}

export interface DividerProps {
  text?: string;
  orientation?: 'left' | 'center' | 'right';
  [key: string]: unknown;
}

export interface TextProps {
  text?: string;
  fontSize?: number;
  color?: string;
  fontWeight?: 'normal' | 'bold';
  marginTop?: number;
  marginRight?: number;
  marginBottom?: number;
  marginLeft?: number;
  [key: string]: unknown;
}

export type ProFormWidth = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number;

export interface FlexContainerProps {
  direction?: React.CSSProperties['flexDirection'];
  justify?: React.CSSProperties['justifyContent'];
  align?: React.CSSProperties['alignItems'];
  wrap?: React.CSSProperties['flexWrap'];
  gap?: number;
  padding?: number;
  border?: string;
  minHeight?: number;
  [key: string]: unknown;
}

export type ComponentProps =
  | ProFormTextProps
  | ProFormTextAreaProps
  | ProFormSelectProps
  | ProFormRadioProps
  | ProFormCheckboxProps
  | ProFormDateProps
  | ProFormDateRangeProps
  | ProFormDigitProps
  | ProFormSwitchProps
  | ProFormGroupProps
  | ProFormListProps
  | ButtonProps
  | DividerProps
  | TextProps
  | FlexContainerProps;

// 组件类型枚举
export enum ComponentType {
  // ProForm 组件类型
  PRO_FORM_TEXT = 'proFormText',
  PRO_FORM_TEXTAREA = 'proFormTextArea',
  PRO_FORM_SELECT = 'proFormSelect',
  PRO_FORM_RADIO = 'proFormRadio',
  PRO_FORM_CHECKBOX = 'proFormCheckbox',
  PRO_FORM_DATE = 'proFormDate',
  PRO_FORM_DATE_RANGE = 'proFormDateRange',
  PRO_FORM_DIGIT = 'proFormDigit',
  PRO_FORM_SWITCH = 'proFormSwitch',
  PRO_FORM_GROUP = 'proFormGroup',
  PRO_FORM_LIST = 'proFormList',
  // 展示和布局组件
  BUTTON = 'button',
  DIVIDER = 'divider',
  TEXT = 'text',
  FLEX_CONTAINER = 'flexContainer',
}

// 组件分类枚举
export enum ComponentCategory {
  PROFORM = 'proForm',
  DISPLAY = 'display',
  LAYOUT = 'layout',
}

// 表单验证规则
export interface FormRule {
  required?: boolean;
  message?: string;
  min?: number;
  max?: number;
  pattern?: string;
}

// 拖拽项目类型
export interface DragItem {
  type: ComponentType;
  id?: string;
}

// 拖拽插入位置类型
export interface InsertPosition {
  index: number;
  parentId?: string; // 父组件ID，如果为空则表示插入到根级别
}

// 表单配置
export interface FormConfig {
  title: string;
  description?: string;
  components: FormComponent[];
  layout: 'horizontal' | 'vertical';
  labelAlign: 'left' | 'right';
  size: 'small' | 'middle' | 'large';
  labelCol?: number;
  wrapperCol?: number;
}

// 组件配置模板
export interface ComponentConfig {
  type: ComponentType;
  label: string;
  icon: string;
  category: ComponentCategory | string;
  defaultProps: ComponentProps;
  configSchema: ConfigField[];
}

// 配置字段
export interface ConfigField {
  key: string;
  label: string;
  type: 'input' | 'select' | 'switch' | 'number' | 'color' | 'textarea';
  options?: Array<{ label: string; value: string | number }>;
  defaultValue?: unknown;
}
