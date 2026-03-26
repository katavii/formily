import { Form, Space } from 'antd';
import type { Store } from 'antd/es/form/interface';
import React from 'react';

import { FormItemRenderer } from '@/components/FormRenderer';
import type { FormComponent, FormConfig } from '@/types';
import { ProForm, type ProFormProps } from '@ant-design/pro-components';

interface ProFormRendererProps extends ProFormProps {
  formConfig: FormConfig;
  onFinish?: (values: Store) => void;
  disabled?: boolean;
}

export const ProFormRenderer: React.FC<ProFormRendererProps> = ({
  formConfig,
  onFinish,
  disabled = false,
  submitter: submitterFromProps,
  ...restProps
}) => {
  const renderComponents = (components: FormComponent[]) => {
    return components.map((component) => (
      <FormItemRenderer key={component.id} component={component} disabled={disabled} />
    ));
  };

  const labelSpan = formConfig.labelCol;
  const wrapperSpan = formConfig.wrapperCol;
  const submitterSpaceSize =
    formConfig.size === 'small' ? 'small' : formConfig.size === 'large' ? 'large' : 'middle';

  const alignedSubmitter: ProFormProps['submitter'] =
    formConfig.layout === 'horizontal' && labelSpan !== undefined
      ? {
          render: (_, doms) => (
            <Form.Item
              wrapperCol={{
                offset: labelSpan,
                span: wrapperSpan !== undefined ? wrapperSpan : 24 - labelSpan,
              }}
              style={{ marginBottom: 0 }}
            >
              <Space size={submitterSpaceSize} wrap>
                {doms}
              </Space>
            </Form.Item>
          ),
        }
      : undefined;

  const submitter = submitterFromProps !== undefined ? submitterFromProps : alignedSubmitter;

  return (
    <ProForm
      layout={formConfig.layout}
      labelAlign={formConfig.labelAlign}
      size={formConfig.size}
      labelCol={labelSpan !== undefined ? { span: labelSpan } : undefined}
      wrapperCol={wrapperSpan !== undefined ? { span: wrapperSpan } : undefined}
      onFinish={onFinish}
      submitter={submitter}
      onFieldsChange={(c) => {
        console.log(c);
      }}
      {...restProps}
    >
      {renderComponents(formConfig.components)}
    </ProForm>
  );
};
