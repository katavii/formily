import { Drawer, message, theme, Typography } from 'antd';
import type { Store } from 'antd/es/form/interface';
import React, { useState } from 'react';

import { ProFormRenderer } from '@/components/ProFormRenderer';
import type { FormConfig } from '@/types';

import { DRAWER_CONFIG, HINT_TEXTS, MESSAGE_TEXTS, TITLE_TEXTS } from './constants';

const { Title, Paragraph } = Typography;

interface PreviewProps {
  visible: boolean;
  onClose: () => void;
  formConfig: FormConfig;
}

export const Preview: React.FC<PreviewProps> = ({ visible, onClose, formConfig }) => {
  const { token } = theme.useToken();
  const [formData, setFormData] = useState<Store>({});

  const handleProFormSubmit = (values: Store) => {
    message.success(MESSAGE_TEXTS.SUBMIT_SUCCESS);
    setFormData(values);
  };

  const smallScrollbar = {
    '&::-webkit-scrollbar': { width: '3px', height: '3px' },
    '&::-webkit-scrollbar-track': { background: 'transparent' },
    '&::-webkit-scrollbar-thumb': { background: token.colorBorderSecondary },
    '&::-webkit-scrollbar-thumb:hover': { background: token.colorTextTertiary },
  };

  return (
    <Drawer
      title={DRAWER_CONFIG.TITLE}
      open={visible}
      onClose={onClose}
      width={DRAWER_CONFIG.WIDTH}
      destroyOnClose
      styles={{
        body: { padding: '20px', background: token.colorBgLayout },
      }}
    >
      <div
        css={{
          display: 'flex',
          flexDirection: 'column',
          gap: 0,
          overflowY: 'auto',
          ...smallScrollbar,
        }}
      >
        {/* 表单区域 */}
        <div
          css={{
            background: token.colorBgContainer,
            border: `1px solid ${token.colorBorderSecondary}`,
            padding: '20px',
          }}
        >
          {formConfig.title && (
            <Title
              level={4}
              css={{ textAlign: 'center', marginBottom: '6px !important', color: token.colorText }}
            >
              {formConfig.title}
            </Title>
          )}
          {formConfig.description && (
            <Paragraph
              css={{
                textAlign: 'center',
                marginBottom: '20px',
                color: token.colorTextSecondary,
                fontSize: '13px',
              }}
            >
              {formConfig.description}
            </Paragraph>
          )}

          {formConfig.components.length === 0 ? (
            <div css={{ textAlign: 'center', padding: '40px 20px' }}>
              <Typography.Text css={{ color: token.colorTextTertiary, fontSize: '12px' }}>
                {HINT_TEXTS.EMPTY_FORM}
              </Typography.Text>
            </div>
          ) : (
            <ProFormRenderer formConfig={formConfig} onFinish={handleProFormSubmit} />
          )}
        </div>

        {/* 提交数据展示 */}
        {Object.keys(formData).length > 0 && (
          <div
            css={{
              marginTop: '12px',
              border: `1px solid ${token.colorBorderSecondary}`,
              background: token.colorBgContainer,
            }}
          >
            <div
              css={{
                padding: '8px 12px',
                borderBottom: `1px solid ${token.colorBorderSecondary}`,
                fontSize: '11px',
                fontWeight: 600,
                color: token.colorTextTertiary,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
            >
              {TITLE_TEXTS.SUBMITTED_DATA}
            </div>
            <pre
              css={{
                background: token.colorBgElevated,
                padding: '12px',
                margin: 0,
                fontSize: '12px',
                fontFamily: token.fontFamily,
                color: token.colorText,
                maxHeight: '400px',
                overflowY: 'auto',
                whiteSpace: 'pre-wrap',
                wordWrap: 'break-word',
                ...smallScrollbar,
              }}
            >
              {JSON.stringify(formData, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </Drawer>
  );
};
