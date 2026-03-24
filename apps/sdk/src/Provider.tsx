import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import { type FC, type PropsWithChildren } from 'react';

import { ANTD_ICON_PREFIX_CLS, ANTD_PREFIX_CLS, THEME_COMPONENTS, THEME_TOKENS } from './theme';

import 'antd/dist/reset.css';

import { Global } from '@emotion/react';

import { globalStyles } from './styles/global';

const Provider: FC<PropsWithChildren> = ({ children }) => {
  return (
    <>
      <Global styles={globalStyles} />
      <ConfigProvider
        locale={zhCN}
        prefixCls={ANTD_PREFIX_CLS}
        iconPrefixCls={ANTD_ICON_PREFIX_CLS}
        theme={{
          token: {
            ...THEME_TOKENS,
            // Ant Design token 映射
            colorPrimary: THEME_TOKENS.colorPrimary,
            colorSuccess: THEME_TOKENS.colorSuccess,
            colorError: THEME_TOKENS.colorError,
            colorWarning: THEME_TOKENS.colorWarning,
            colorBgContainer: THEME_TOKENS.colorBgContainer,
            colorBgLayout: THEME_TOKENS.colorBgLayout,
            colorBgElevated: THEME_TOKENS.colorBgElevated,
            colorBorder: THEME_TOKENS.colorBorder,
            colorBorderSecondary: THEME_TOKENS.colorBorderSecondary,
            colorText: THEME_TOKENS.colorText,
            colorTextSecondary: THEME_TOKENS.colorTextSecondary,
            colorTextTertiary: THEME_TOKENS.colorTextTertiary,
            colorTextQuaternary: THEME_TOKENS.colorTextQuaternary,
            borderRadius: THEME_TOKENS.borderRadius,
            borderRadiusLG: THEME_TOKENS.borderRadius,
            borderRadiusSM: THEME_TOKENS.borderRadius,
            fontSize: THEME_TOKENS.fontSize,
            fontFamily: THEME_TOKENS.fontFamily,
            boxShadow: THEME_TOKENS.boxShadow,
            boxShadowSecondary: THEME_TOKENS.boxShadowSecondary,
            controlHeight: 30,
            controlHeightSM: 24,
            controlHeightLG: 36,
            paddingContentHorizontal: 10,
          },
          components: {
            ...THEME_COMPONENTS,
            Button: {
              borderRadius: THEME_TOKENS.borderRadius,
              controlHeight: 30,
              paddingInline: 10,
              fontSize: 12,
              fontWeight: 500,
            },
            Input: {
              borderRadius: THEME_TOKENS.borderRadius,
              controlHeight: 28,
              fontSize: 12,
              colorBgContainer: THEME_TOKENS.colorBgContainer,
            },
            Select: {
              borderRadius: THEME_TOKENS.borderRadius,
              controlHeight: 28,
              fontSize: 12,
              colorBgContainer: THEME_TOKENS.colorBgContainer,
            },
            Form: {
              labelFontSize: 13,
              labelColor: THEME_TOKENS.colorTextSecondary,
              itemMarginBottom: THEME_TOKENS.itemMarginBottom,
            },
            Divider: {
              colorSplit: THEME_TOKENS.colorBorder,
              marginLG: 12,
            },
            Modal: {
              borderRadius: THEME_TOKENS.borderRadius,
              boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
            },
            DatePicker: {
              colorBgContainer: THEME_TOKENS.colorBgContainer,
              colorBgElevated: '#ffffff',
            },
          },
        }}
      >
        {children}
      </ConfigProvider>
    </>
  );
};

export { Provider };
