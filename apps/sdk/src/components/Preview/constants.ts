import { ComponentType } from '@/types';

// 抽屉配置常量
export const DRAWER_CONFIG = {
  TITLE: '表单预览',
  WIDTH: 1300,
};

// 按钮文本常量
export const BUTTON_TEXTS = {
  SUBMIT: '提交表单',
  RESET: '重置',
  COPY: '复制',
};

// 消息文本常量
export const MESSAGE_TEXTS = {
  SUBMIT_SUCCESS: '表单提交成功！',
  VALIDATION_ERROR: '请检查表单填写是否完整',
  FORM_RESET: '表单已重置',
  COPY_SUCCESS: '已复制提交数据',
  COPY_FAILED: '复制失败，请手动选择文本复制',
};

// 标题文本常量
export const TITLE_TEXTS = {
  SUBMITTED_DATA: '提交的数据',
};

// 提示文本常量
export const HINT_TEXTS = {
  EMPTY_FORM: '暂无表单组件，请先在设计器中添加组件',
};

// 不可提交的组件类型常量
export const NON_SUBMITTABLE_COMPONENTS = [
  ComponentType.BUTTON,
  ComponentType.DIVIDER,
  ComponentType.TEXT,
];

// 表单配置常量
export const FORM_CONFIG = {
  SHOW_LABEL: true,
  MARGIN_BOTTOM: 16,
};
