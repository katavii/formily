import { Form, Space } from 'antd';
import type { Store } from 'antd/es/form/interface';
import React, { forwardRef, useCallback } from 'react';

import { FormItemRenderer } from '@/components/FormRenderer';
import type { FormComponent, FormConfig } from '@/types';
import { ProForm, type ProFormInstance, type ProFormProps } from '@ant-design/pro-components';

export type { ProFormInstance };

interface ProFormRendererProps extends ProFormProps {
  formConfig: FormConfig;
  onFinish?: (values: Store) => void;
  disabled?: boolean;
}

function assignRef<T>(r: React.Ref<T> | undefined, value: T | null) {
  if (r === undefined || r === null) return;
  if (typeof r === 'function') {
    r(value);
  } else {
    (r as React.MutableRefObject<T | null>).current = value;
  }
}

export const ProFormRenderer = forwardRef<ProFormInstance, ProFormRendererProps>(
  function ProFormRenderer(
    {
      formConfig,
      onFinish,
      disabled = false,
      submitter: submitterFromProps,
      formRef: formRefFromProps,
      ...restProps
    },
    ref
  ) {
    const mergedFormRef = useCallback(
      (instance: ProFormInstance | null) => {
        assignRef(ref, instance);
        assignRef(formRefFromProps as React.Ref<ProFormInstance> | undefined, instance);
      },
      [ref, formRefFromProps]
    );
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
        formRef={mergedFormRef as unknown as ProFormProps['formRef']}
        layout={formConfig.layout}
        labelAlign={formConfig.labelAlign}
        size={formConfig.size}
        labelCol={labelSpan !== undefined ? { span: labelSpan } : undefined}
        wrapperCol={wrapperSpan !== undefined ? { span: wrapperSpan } : undefined}
        onFinish={onFinish}
        submitter={submitter}
        {...restProps}
      >
        {renderComponents(formConfig.components)}
      </ProForm>
    );
  }
);

ProFormRenderer.displayName = 'ProFormRenderer';
