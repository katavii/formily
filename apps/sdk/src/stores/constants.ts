import { ComponentType, type FormConfig } from '@/types';

// 默认表单配置常量
export const DEFAULT_FORM_CONFIG: FormConfig = {
  title: '新建表单',
  description: '',
  components: [],
  layout: 'horizontal',
  labelAlign: 'right',
  size: 'middle',
};

// 组件默认标签常量
export const COMPONENT_DEFAULT_LABELS = {
  [ComponentType.BUTTON]: '按钮',
  [ComponentType.DIVIDER]: '分割线',
  [ComponentType.TEXT]: '文本',
  [ComponentType.FLEX_CONTAINER]: 'Flex容器',
  // 组件标签
  [ComponentType.PRO_FORM_TEXT]: '文本',
  [ComponentType.PRO_FORM_TEXTAREA]: '多行文本',
  [ComponentType.PRO_FORM_SELECT]: '下拉选择',
  [ComponentType.PRO_FORM_RADIO]: '单选框',
  [ComponentType.PRO_FORM_CHECKBOX]: '多选框',
  [ComponentType.PRO_FORM_DATE]: '日期选择',
  [ComponentType.PRO_FORM_DATE_RANGE]: '日期范围',
  [ComponentType.PRO_FORM_DIGIT]: '数字输入',
  [ComponentType.PRO_FORM_SWITCH]: '开关',
  [ComponentType.PRO_FORM_GROUP]: '组合',
  [ComponentType.PRO_FORM_LIST]: '动态列表',
} as const;

// 默认选项数据常量
const DEFAULT_OPTIONS = [
  { label: '选项1', value: '值1' },
  { label: '选项2', value: '值2' },
] as const;

// 组件默认属性常量
export const COMPONENT_DEFAULT_PROPS = {
  [ComponentType.BUTTON]: {
    text: '按钮',
    type: 'primary',
    size: 'middle',
  },
  [ComponentType.DIVIDER]: {
    text: '分割线',
  },
  [ComponentType.TEXT]: {
    text: '文本内容',
    fontSize: 14,
  },
  [ComponentType.FLEX_CONTAINER]: {
    direction: 'row',
    justify: 'flex-start',
    align: 'center',
    wrap: 'nowrap',
    gap: 8,
    padding: 16,
    border: '1px dashed #d9d9d9',
    minHeight: 20,
  },
  // 组件默认属性
  [ComponentType.PRO_FORM_TEXT]: {
    placeholder: '请输入',
    width: 'md',
    allowClear: true,
  },
  [ComponentType.PRO_FORM_TEXTAREA]: {
    placeholder: '请输入',
    width: 'md',
    rows: 4,
    allowClear: true,
  },
  [ComponentType.PRO_FORM_SELECT]: {
    placeholder: '请选择',
    width: 'md',
    options: DEFAULT_OPTIONS,
    allowClear: true,
  },
  [ComponentType.PRO_FORM_RADIO]: {
    options: DEFAULT_OPTIONS,
  },
  [ComponentType.PRO_FORM_CHECKBOX]: {
    options: DEFAULT_OPTIONS,
  },
  [ComponentType.PRO_FORM_DATE]: {
    placeholder: '请选择日期',
    width: 'md',
    allowClear: true,
    showTime: false,
  },
  [ComponentType.PRO_FORM_DATE_RANGE]: {
    placeholder: ['开始日期', '结束日期'],
    width: 'md',
    allowClear: true,
    showTime: false,
  },
  [ComponentType.PRO_FORM_DIGIT]: {
    placeholder: '请输入数字',
    width: 'md',
    min: 0,
    allowClear: true,
  },
  [ComponentType.PRO_FORM_SWITCH]: {
    checkedChildren: '开启',
    unCheckedChildren: '关闭',
  },
  [ComponentType.PRO_FORM_GROUP]: {
    title: '组合标题',
    gap: 8,
  },
  [ComponentType.PRO_FORM_LIST]: {
    name: 'list',
    label: '列表项',
    displayMode: 'ghost',
    alwaysShowItemLabel: true,
    creatorButtonProps: { creatorButtonText: '新增一行' },
  },
} as const;
