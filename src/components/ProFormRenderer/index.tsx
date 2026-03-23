import type { Store } from 'antd/es/form/interface';
import React from 'react';

import { FormItemRenderer } from '@/components/FormRenderer';
import type { FormComponent, FormConfig } from '@/types';
import { ProForm } from '@ant-design/pro-components';

interface ProFormRendererProps {
  formConfig: FormConfig;
  onFinish?: (values: Store) => void;
  disabled?: boolean;
}

export const ProFormRenderer: React.FC<ProFormRendererProps> = ({
  formConfig,
  onFinish,
  disabled = false,
}) => {
  const renderComponents = (components: FormComponent[]) => {
    return components.map((component) => (
      <FormItemRenderer key={component.id} component={component} disabled={disabled} />
    ));
  };

  return (
    <ProForm
      layout={formConfig.layout}
      labelAlign={formConfig.labelAlign}
      size={formConfig.size}
      labelCol={formConfig.labelCol !== undefined ? { span: formConfig.labelCol } : undefined}
      wrapperCol={formConfig.wrapperCol !== undefined ? { span: formConfig.wrapperCol } : undefined}
      onFinish={onFinish}
      submitter={{
        searchConfig: {
          submitText: '提交',
          resetText: '重置',
        },
      }}
    >
      {renderComponents(formConfig.components)}
    </ProForm>
  );
};
