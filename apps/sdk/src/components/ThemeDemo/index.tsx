import { Button, Card, Divider, Space, Typography } from 'antd';
import React from 'react';

import { createTokenBasedStyles, useToken } from '@/styles/global';

const { Title, Text, Paragraph } = Typography;

/**
 * 主题演示组件
 * 展示如何使用 Ant Design 5.0 的 Design Token 系统
 */
export const ThemeDemo: React.FC = () => {
  // 获取当前主题的 Design Token
  const { token } = useToken();

  // 基于 token 创建样式
  const styles = createTokenBasedStyles(token);

  return (
    <div style={{ padding: token.padding }}>
      <Title level={2}>主题 Design Token 演示</Title>

      <Space direction='vertical' size='large' style={{ width: '100%' }}>
        {/* 颜色系统展示 */}
        <Card title='颜色系统' size='small'>
          <Space wrap>
            <div
              style={{
                width: 60,
                height: 40,
                background: token.colorPrimary,
                borderRadius: token.borderRadius,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontSize: '12px',
              }}
            >
              主色
            </div>
            <div
              style={{
                width: 60,
                height: 40,
                background: token.colorSuccess,
                borderRadius: token.borderRadius,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontSize: '12px',
              }}
            >
              成功
            </div>
            <div
              style={{
                width: 60,
                height: 40,
                background: token.colorWarning,
                borderRadius: token.borderRadius,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontSize: '12px',
              }}
            >
              警告
            </div>
            <div
              style={{
                width: 60,
                height: 40,
                background: token.colorError,
                borderRadius: token.borderRadius,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontSize: '12px',
              }}
            >
              错误
            </div>
          </Space>
        </Card>

        {/* 文本系统展示 */}
        <Card title='文本系统' size='small'>
          <Space direction='vertical'>
            <Text style={{ color: token.colorText, fontSize: token.fontSize }}>
              主要文本 (colorText)
            </Text>
            <Text style={{ color: token.colorTextSecondary }}>次要文本 (colorTextSecondary)</Text>
            <Text style={{ color: token.colorTextTertiary }}>第三级文本 (colorTextTertiary)</Text>
            <Text style={{ color: token.colorTextQuaternary }}>
              第四级文本 (colorTextQuaternary)
            </Text>
          </Space>
        </Card>

        {/* 尺寸系统展示 */}
        <Card title='尺寸系统' size='small'>
          <Space direction='vertical'>
            <div>控件高度: {token.controlHeight}px</div>
            <div>边框圆角: {token.borderRadius}px</div>
            <div>基础字体大小: {token.fontSize}px</div>
            <div>行高: {token.lineHeight}</div>
            <div>基础间距单位: {token.sizeUnit}px</div>
          </Space>
        </Card>

        {/* 样式工具函数演示 */}
        <Card title='样式工具函数演示' size='small'>
          <Space direction='vertical' style={{ width: '100%' }}>
            <div css={styles.card}>使用 createTokenBasedStyles 创建的卡片样式</div>
            <div css={styles.panel}>使用 createTokenBasedStyles 创建的面板样式</div>
            <div css={styles.text.primary}>主要文本样式</div>
            <div css={styles.text.secondary}>次要文本样式</div>
          </Space>
        </Card>

        {/* 间距系统展示 */}
        <Card title='间距系统' size='small'>
          <Space direction='vertical'>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))',
                gap: token.margin,
              }}
            >
              <div
                style={{
                  background: token.colorFillTertiary,
                  padding: token.paddingXXS,
                  textAlign: 'center',
                  borderRadius: token.borderRadiusSM,
                }}
              >
                XXS: {token.paddingXXS}px
              </div>
              <div
                style={{
                  background: token.colorFillTertiary,
                  padding: token.paddingXS,
                  textAlign: 'center',
                  borderRadius: token.borderRadiusSM,
                }}
              >
                XS: {token.paddingXS}px
              </div>
              <div
                style={{
                  background: token.colorFillTertiary,
                  padding: token.paddingSM,
                  textAlign: 'center',
                  borderRadius: token.borderRadiusSM,
                }}
              >
                SM: {token.paddingSM}px
              </div>
              <div
                style={{
                  background: token.colorFillTertiary,
                  padding: token.padding,
                  textAlign: 'center',
                  borderRadius: token.borderRadius,
                }}
              >
                Base: {token.padding}px
              </div>
              <div
                style={{
                  background: token.colorFillTertiary,
                  padding: token.paddingLG,
                  textAlign: 'center',
                  borderRadius: token.borderRadiusLG,
                }}
              >
                LG: {token.paddingLG}px
              </div>
            </div>
          </Space>
        </Card>

        {/* Token 信息展示 */}
        <Card title='当前主题 Token 信息' size='small'>
          <Paragraph>
            <Text code>当前主题模式:</Text> {token.colorPrimary === '#4080ff' ? '默认' : '自定义'}
          </Paragraph>
          <Paragraph>
            <Text code>主色调:</Text> {token.colorPrimary}
          </Paragraph>
          <Paragraph>
            <Text code>背景色:</Text> {token.colorBgContainer}
          </Paragraph>
          <Paragraph>
            <Text code>边框圆角:</Text> {token.borderRadius}px
          </Paragraph>
        </Card>

        <Divider />

        {/* 交互演示 */}
        <Card title='组件交互演示' size='small'>
          <Space wrap>
            <Button type='primary'>主要按钮</Button>
            <Button>默认按钮</Button>
            <Button type='dashed'>虚线按钮</Button>
            <Button type='text'>文本按钮</Button>
            <Button type='link'>链接按钮</Button>
            <Button danger>危险按钮</Button>
          </Space>
        </Card>
      </Space>
    </div>
  );
};

export default ThemeDemo;
