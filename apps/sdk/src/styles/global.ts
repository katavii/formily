import { theme as antdTheme, type GlobalToken } from 'antd';

import { ANTD_PREFIX_CLS, THEME_TOKENS } from '@/theme';
import { css } from '@emotion/react';

// 获取当前主题 token
const { useToken } = antdTheme;

// ============= 基于 Design Token 的样式工具函数 =============
/**
 * 创建基于 Design Token 的样式
 * 这个函数应该在 React 组件内部使用，配合 useToken hook
 */
export const createTokenBasedStyles = (token: GlobalToken) => ({
  // 常用的组合样式
  card: css`
    background: ${token.colorBgContainer};
    border: 1px solid ${token.colorBorder};
    border-radius: ${token.borderRadius}px;
    box-shadow: ${token.boxShadowTertiary};
    padding: ${token.padding}px;
  `,

  panel: css`
    background: ${token.colorBgElevated};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: ${token.borderRadius}px;
    padding: ${token.paddingSM}px;
  `,

  text: {
    primary: css`
      color: ${token.colorText};
      font-size: ${token.fontSize}px;
      line-height: ${token.lineHeight};
    `,
    secondary: css`
      color: ${token.colorTextSecondary};
      font-size: ${token.fontSizeSM}px;
    `,
    tertiary: css`
      color: ${token.colorTextTertiary};
      font-size: ${token.fontSizeSM}px;
    `,
  },

  button: {
    primary: css`
      background: ${token.colorPrimary};
      border-color: ${token.colorPrimary};
      color: ${token.colorWhite};
      border-radius: ${token.borderRadius}px;

      &:hover {
        background: ${token.colorPrimaryHover};
        border-color: ${token.colorPrimaryHover};
      }

      &:active {
        background: ${token.colorPrimaryActive};
        border-color: ${token.colorPrimaryActive};
      }
    `,
  },
});

// ============= 全局基础样式 =============
export const globalStyles = css`
  @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&display=swap');

  html,
  body {
    height: 100%;
    margin: 0;
    padding: 0;
    overflow: hidden;
    font-family: ${THEME_TOKENS.fontFamily};
    font-size: ${THEME_TOKENS.fontSize}px;
    line-height: 1.5;
    color: ${THEME_TOKENS.colorText};
    background: ${THEME_TOKENS.colorBgLayout};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  #root {
    height: 100%;
  }

  * {
    box-sizing: border-box;
  }

  /* ProFormList action 与 Form item 下边距保持一致（类名随 antd prefixCls 变化） */
  .${ANTD_PREFIX_CLS}-pro-form-list-action {
    margin-block-end: ${THEME_TOKENS.itemMarginBottom}px !important;
  }

  /* ProForm 分组标题下边距 */
  .${ANTD_PREFIX_CLS}-pro-form-group-title {
    margin-block-end: ${THEME_TOKENS.paddingXS}px !important;
  }

  /* 自定义滚动条样式 - 极简细线 */
  ::-webkit-scrollbar {
    width: 4px;
    height: 4px;
  }

  ::-webkit-scrollbar-track {
    background: transparent;
  }

  ::-webkit-scrollbar-thumb {
    background: ${THEME_TOKENS.colorBorder};
    border-radius: 0;
    transition: background 0.15s ease;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: ${THEME_TOKENS.colorTextTertiary};
  }

  ::-webkit-scrollbar-corner {
    background: transparent;
  }
`;

// ============= 动画定义 =============
export const animations = {
  // 边框发光动画
  borderGlow: css`
    @keyframes borderGlow {
      0% {
        opacity: 0.5;
        box-shadow: 0 0 4px ${THEME_TOKENS.colorPrimary};
      }
      100% {
        opacity: 0.8;
        box-shadow: 0 0 8px ${THEME_TOKENS.colorPrimary};
      }
    }
  `,

  // 弹跳动画
  bounce: css`
    @keyframes bounce {
      0%,
      20%,
      50%,
      80%,
      100% {
        transform: translateY(0);
      }
      40% {
        transform: translateY(-10px);
      }
      60% {
        transform: translateY(-5px);
      }
    }
  `,

  // 插入脉冲动画
  insertPulse: css`
    @keyframes insertPulse {
      0% {
        background: linear-gradient(
          90deg,
          ${THEME_TOKENS.colorPrimary} 0%,
          ${THEME_TOKENS.colorPrimaryHover} 100%
        );
        box-shadow: 0 0 8px rgba(64, 128, 255, 0.4);
      }
      100% {
        background: linear-gradient(
          90deg,
          ${THEME_TOKENS.colorPrimaryHover} 0%,
          ${THEME_TOKENS.colorPrimary} 100%
        );
        box-shadow: 0 0 12px rgba(64, 128, 255, 0.6);
      }
    }
  `,

  // 点脉冲动画
  dotPulse: css`
    @keyframes dotPulse {
      0% {
        transform: scale(1);
        box-shadow: 0 0 4px rgba(64, 128, 255, 0.5);
      }
      100% {
        transform: scale(1.1);
        box-shadow: 0 0 8px rgba(64, 128, 255, 0.8);
      }
    }
  `,

  // 淡入动画
  fadeIn: css`
    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `,

  // 缩放动画
  scaleIn: css`
    @keyframes scaleIn {
      from {
        opacity: 0;
        transform: scale(0.9);
      }
      to {
        opacity: 1;
        transform: scale(1);
      }
    }
  `,
};

// ============= 滚动条样式 =============
export const scrollbarStyles = css`
  &::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  &::-webkit-scrollbar-track {
    background: ${THEME_TOKENS.colorBorderSecondary};
    border-radius: ${THEME_TOKENS.borderRadius}px;
  }

  &::-webkit-scrollbar-thumb {
    background: ${THEME_TOKENS.colorTextQuaternary};
    border-radius: ${THEME_TOKENS.borderRadius}px;
    transition: background 0.2s ease;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: ${THEME_TOKENS.colorTextTertiary};
  }

  &::-webkit-scrollbar-corner {
    background: ${THEME_TOKENS.colorBorderSecondary};
  }
`;

// ============= 小型滚动条样式 =============
export const smallScrollbarStyles = css`
  &::-webkit-scrollbar {
    width: 3px;
    height: 3px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: ${THEME_TOKENS.colorBorder};
    border-radius: 0;
    transition: background 0.15s ease;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: ${THEME_TOKENS.colorTextTertiary};
  }
`;
// ============= 常用样式混合器 =============
export const mixins = {
  // 卡片样式
  card: css`
    background: ${THEME_TOKENS.colorBgContainer};
    border: 1px solid ${THEME_TOKENS.colorBorder};
    border-radius: ${THEME_TOKENS.borderRadius}px;
    box-shadow: ${THEME_TOKENS.boxShadowTertiary};
    transition: all 0.2s ease;

    &:hover {
      box-shadow: ${THEME_TOKENS.boxShadowSecondary};
    }
  `,

  // 面板样式
  panel: css`
    background: ${THEME_TOKENS.colorBgElevated};
    border: 1px solid ${THEME_TOKENS.colorBorderSecondary};
    border-radius: ${THEME_TOKENS.borderRadius}px;
  `,

  // 居中布局
  center: css`
    display: flex;
    align-items: center;
    justify-content: center;
  `,

  // 文本省略
  ellipsis: css`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  `,

  // 多行文本省略
  ellipsisMultiline: (lines: number = 2) => css`
    display: -webkit-box;
    -webkit-line-clamp: ${lines};
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
  `,
};

// ============= 导出兼容性 =============
// 保持向后兼容
export const theme = THEME_TOKENS;

// 导出 antd theme 实用工具
export { antdTheme, useToken };
