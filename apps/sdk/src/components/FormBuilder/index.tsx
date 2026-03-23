import { Button, Layout, message, Space, theme } from 'antd';
import React from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';

import Logo from '@/assets/logo.svg?react';
import { ComponentLibrary } from '@/components/ComponentLibrary';
import { Preview } from '@/components/Preview';
import { PropertyPanel } from '@/components/PropertyPanel';
import { useFormStore } from '@/stores/formStore';
import { ClearOutlined, CodeOutlined, EyeOutlined, SaveOutlined } from '@ant-design/icons';

import { Canvas } from './Canvas';
import { BUTTON_TEXTS, LAYOUT_SIZES, MESSAGE_TEXTS, TITLES } from './constants';

const { Sider, Content, Header } = Layout;

export const FormBuilder: React.FC = () => {
  const { token } = theme.useToken();
  const { formConfig, clearForm } = useFormStore();
  const [previewVisible, setPreviewVisible] = React.useState(false);

  const handleSave = () => {
    const config = JSON.stringify(formConfig, null, 2);
    console.log('表单配置:', config);
    navigator.clipboard
      .writeText(config)
      .then(() => {
        message.success(MESSAGE_TEXTS.CONFIG_COPIED);
      })
      .catch(() => {
        message.error(MESSAGE_TEXTS.COPY_FAILED);
      });
  };

  const handleClear = () => {
    clearForm();
    message.success(MESSAGE_TEXTS.FORM_CLEARED);
  };

  const handleViewCode = () => {
    const config = JSON.stringify(formConfig, null, 2);
    console.log('表单配置代码:', config);
    message.info(MESSAGE_TEXTS.CONFIG_OUTPUT);
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <Layout
        css={{ height: '100vh' }}
        style={{
          background: token.colorBgLayout,
          fontFamily: token.fontFamily,
        }}
      >
        {/* 顶部工具栏 */}
        <Header
          css={{ position: 'relative', zIndex: 100 }}
          style={{
            background: token.colorBgContainer,
            padding: `0 ${token.paddingLG}px`,
            borderBottom: `1px solid ${token.colorBorder}`,
            boxShadow: 'none',
            height: '48px',
            lineHeight: '48px',
          }}
        >
          <div
            css={{
              display: 'grid',
              gridTemplateColumns: '1fr auto 1fr',
              alignItems: 'center',
              height: '100%',
            }}
          >
            {/* 左：Logo + 标题 */}
            <div css={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Logo width={20} height={20} style={{ color: token.colorPrimary }} />
              <span
                css={{
                  fontSize: '13px',
                  fontWeight: 600,
                  color: token.colorText,
                  letterSpacing: '0.02em',
                }}
              >
                {TITLES.FORM_BUILDER}
              </span>
              <span
                css={{
                  fontSize: '12px',
                  color: token.colorTextTertiary,
                  fontWeight: 400,
                  paddingLeft: '8px',
                  borderLeft: `1px solid ${token.colorBorder}`,
                }}
              >
                v1.0
              </span>
            </div>

            {/* 中：预览 + 查看代码（绝对居中） */}
            <Space size={4}>
              <Button
                type='text'
                icon={<EyeOutlined />}
                onClick={() => setPreviewVisible(true)}
                css={{
                  height: '30px',
                  padding: '0 10px',
                  borderRadius: `${token.borderRadius}px`,
                  fontSize: '12px',
                  color: token.colorTextSecondary,
                  border: `1px solid transparent`,
                  transition: 'all 0.15s ease',
                  '&:hover': {
                    color: token.colorText,
                    background: token.colorBgElevated,
                    border: `1px solid ${token.colorBorder}`,
                  },
                }}
              >
                {BUTTON_TEXTS.PREVIEW}
              </Button>
              <Button
                type='text'
                icon={<CodeOutlined />}
                onClick={handleViewCode}
                css={{
                  height: '30px',
                  padding: '0 10px',
                  borderRadius: `${token.borderRadius}px`,
                  fontSize: '12px',
                  color: token.colorTextSecondary,
                  border: `1px solid transparent`,
                  transition: 'all 0.15s ease',
                  '&:hover': {
                    color: token.colorText,
                    background: token.colorBgElevated,
                    border: `1px solid ${token.colorBorder}`,
                  },
                }}
              >
                {BUTTON_TEXTS.VIEW_CODE}
              </Button>
            </Space>

            {/* 右：保存 + 清除 */}
            <div
              css={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                gap: '4px',
              }}
            >
              <Button
                type='primary'
                icon={<SaveOutlined />}
                onClick={handleSave}
                css={{
                  height: '30px',
                  padding: '0 12px',
                  borderRadius: `${token.borderRadius}px`,
                  fontSize: '12px',
                  fontWeight: 500,
                  boxShadow: 'none',
                  border: 'none',
                  transition: 'all 0.15s ease',
                }}
              >
                {BUTTON_TEXTS.SAVE_CONFIG}
              </Button>
              <Button
                type='text'
                icon={<ClearOutlined />}
                onClick={handleClear}
                css={{
                  height: '30px',
                  padding: '0 10px',
                  borderRadius: `${token.borderRadius}px`,
                  fontSize: '12px',
                  color: token.colorTextTertiary,
                  border: `1px solid transparent`,
                  transition: 'all 0.15s ease',
                  '&:hover': {
                    color: token.colorError,
                    background: 'rgba(220, 38, 38, 0.05)',
                    border: `1px solid rgba(220, 38, 38, 0.2)`,
                  },
                }}
              >
                {BUTTON_TEXTS.CLEAR}
              </Button>
            </div>
          </div>
        </Header>

        <Layout
          css={{
            height: 'calc(100vh - 48px)',
            position: 'relative',
            '&::before': {
              content: '""',
              position: 'absolute',
              left: `${LAYOUT_SIZES.LEFT_SIDER_WIDTH}px`,
              top: 0,
              bottom: 0,
              width: '1px',
              background: token.colorBorder,
              zIndex: 1,
            },
            '&::after': {
              content: '""',
              position: 'absolute',
              right: `${LAYOUT_SIZES.RIGHT_SIDER_WIDTH}px`,
              top: 0,
              bottom: 0,
              width: '1px',
              background: token.colorBorder,
              zIndex: 1,
            },
          }}
        >
          {/* 左侧组件库 */}
          <Sider
            width={LAYOUT_SIZES.LEFT_SIDER_WIDTH}
            css={{
              background: 'transparent',
              padding: 0,
              height: '100%',
              overflow: 'hidden',
            }}
            style={{ background: token.colorBgContainer }}
          >
            <div css={{ height: '100%', background: 'inherit', overflow: 'hidden' }}>
              <ComponentLibrary />
            </div>
          </Sider>

          {/* 中间画布区域 */}
          <Content
            css={{
              padding: 0,
              position: 'relative',
              height: '100%',
            }}
          >
            <Canvas />
          </Content>

          {/* 右侧属性面板 */}
          <Sider
            width={LAYOUT_SIZES.RIGHT_SIDER_WIDTH}
            css={{
              background: 'transparent',
              padding: 0,
              height: '100%',
              overflow: 'hidden',
            }}
            style={{ background: token.colorBgContainer }}
          >
            <div css={{ height: '100%', background: 'inherit', overflow: 'hidden' }}>
              <PropertyPanel />
            </div>
          </Sider>
        </Layout>

        {/* 预览弹窗 */}
        <Preview
          visible={previewVisible}
          onClose={() => setPreviewVisible(false)}
          formConfig={formConfig}
        />
      </Layout>
    </DndProvider>
  );
};
