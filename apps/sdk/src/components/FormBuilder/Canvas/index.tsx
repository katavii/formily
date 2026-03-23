import { theme } from 'antd';
import React from 'react';
import { v4 as uuidv4 } from 'uuid';

import { useFormStore } from '@/stores/formStore';
import type { FormComponent } from '@/types';

import { borderGlow, bounce } from './animations';
import CanvasContent from './CanvasContent';
import CanvasHeader from './CanvasHeader';
import { TEXT_CONTENT } from './constants';

export const Canvas: React.FC = () => {
  const { token } = theme.useToken();
  const { formConfig, selectComponent, removeComponent, setInsertPosition } = useFormStore();

  const handleComponentClick = (component: FormComponent, event: React.MouseEvent) => {
    event.stopPropagation();
    selectComponent(component);
  };

  const handleCanvasClick = () => {
    selectComponent(null);
    setInsertPosition(null);
  };

  const handleRemoveComponent = (id: string, event: React.MouseEvent) => {
    event.stopPropagation();
    removeComponent(id);
  };

  const handleCopyComponent = (component: FormComponent, event: React.MouseEvent) => {
    event.stopPropagation();

    const copyName = (name: string | string[]): string | string[] => {
      if (Array.isArray(name)) {
        const arr = [...name];
        arr[arr.length - 1] = `${arr[arr.length - 1]}${TEXT_CONTENT.COPY_SUFFIX}`;
        return arr;
      }
      return `${name}${TEXT_CONTENT.COPY_SUFFIX}`;
    };

    const deepCopyComponent = (comp: FormComponent): FormComponent => ({
      ...comp,
      id: uuidv4(),
      name: copyName(comp.name ?? ''),
      children: comp.children ? comp.children.map(deepCopyComponent) : undefined,
    });

    const newComponent = deepCopyComponent(component);
    const index = formConfig.components.findIndex((c) => c.id === component.id);
    const components = [...formConfig.components];
    components.splice(index + 1, 0, newComponent);
    useFormStore.getState().setFormConfig({ components });
  };

  return (
    <div
      css={{
        height: '100%',
        borderRadius: 0,
        border: 'none',
        overflow: 'hidden',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        [`@keyframes ${borderGlow.name}`]: {
          '0%': { opacity: 0.5, boxShadow: `0 0 4px ${token.colorPrimary}` },
          '100%': { opacity: 0.8, boxShadow: `0 0 8px ${token.colorPrimary}` },
        },
        [`@keyframes ${bounce.name}`]: {
          '0%, 20%, 50%, 80%, 100%': { transform: 'translateY(0)' },
          '40%': { transform: 'translateY(-10px)' },
          '60%': { transform: 'translateY(-5px)' },
        },
      }}
    >
      <CanvasHeader title={formConfig.title} />
      <CanvasContent
        onComponentClick={handleComponentClick}
        onRemoveComponent={handleRemoveComponent}
        onCopyComponent={handleCopyComponent}
        onCanvasClick={handleCanvasClick}
      />
    </div>
  );
};
