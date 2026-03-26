// 主题配置常量 - 扁平亮色开发者风格
export const THEME_TOKENS = {
  // 主色系 - 蓝色调，专业感
  colorPrimary: '#2563eb',
  colorPrimaryHover: '#1d4ed8',
  colorPrimaryActive: '#1e40af',
  colorPrimaryBg: 'rgba(37, 99, 235, 0.05)',
  colorPrimaryBgHover: 'rgba(37, 99, 235, 0.09)',
  colorPrimaryBorder: 'rgba(37, 99, 235, 0.18)',

  // 边框色 - 清晰细线
  borderRadius: 2,
  colorBorder: '#cbd5e1',
  colorBorderSecondary: '#e2e8f0',
  colorBorderLight: '#f1f5f9',

  // 背景色 - 亮色层次
  colorBgContainer: '#ffffff',
  colorBgLayout: '#f8fafc',
  colorBgElevated: '#ffffff',

  // 文本色 - 高对比
  colorText: '#0f172a',
  colorTextSecondary: '#475569',
  colorTextTertiary: '#94a3b8',
  colorTextQuaternary: '#cbd5e1',

  // 状态色
  colorSuccess: '#16a34a',
  colorError: '#dc2626',
  colorWarning: '#d97706',

  // 字体 - 等宽字体优先
  fontSize: 13,
  fontSizeSM: 12,
  fontSizeLG: 14,
  fontSizeXL: 15,
  fontFamily:
    '"JetBrains Mono", "Fira Code", "Cascadia Code", "SF Mono", Consolas, "Liberation Mono", Menlo, monospace',
  fontWeightStrong: 600,

  // 间距
  padding: 16,
  paddingSM: 12,
  paddingXS: 8,
  paddingXXS: 4,
  paddingLG: 24,
  /** Form item 与 ProFormList action 的下边距，保持统一 */
  itemMarginBottom: 10,

  // 阴影 - 轻量层次，低透明度与 slate 色相，避免厚重感
  boxShadow: '0 1px 2px -1px rgba(15, 23, 42, 0.06), 0 2px 4px -1px rgba(15, 23, 42, 0.04)',
  boxShadowSecondary:
    '0 4px 6px -2px rgba(15, 23, 42, 0.05), 0 10px 15px -3px rgba(15, 23, 42, 0.06)',
  boxShadowTertiary: '0 1px 2px 0 rgba(15, 23, 42, 0.04)',
} as const;

/** antd 根类名前缀（不含 `.`），需与 Provider 中 ConfigProvider 一致，避免宿主页面 `.ant-*` 覆盖 */
export const ANTD_PREFIX_CLS = 'y-formily-ant';

/** antd 图标类名前缀 */
export const ANTD_ICON_PREFIX_CLS = 'y-formily-anticon';

/** 生成 antd 子节点选择器，如 `antdCls('input')` → `.y-formily-ant-input` */
export const antdCls = (part: string) => `.${ANTD_PREFIX_CLS}-${part}`;

// 主题组件配置常量
export const THEME_COMPONENTS = {
  Layout: {
    bodyBg: '#f8fafc',
    headerBg: '#ffffff',
    siderBg: '#ffffff',
    headerHeight: 48,
  },
};
