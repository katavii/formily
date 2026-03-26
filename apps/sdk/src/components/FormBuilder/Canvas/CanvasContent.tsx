import { theme } from 'antd';
import React from 'react';
import { useDrop } from 'react-dnd';

import { useFormStore } from '@/stores/formStore';
import type { DragItem, FormComponent } from '@/types';
import { DragOutlined } from '@ant-design/icons';
import { ProForm } from '@ant-design/pro-components';

import { DRAG_CONFIG, TEXT_CONTENT } from './constants';
import DroppableComponentRenderer from './DroppableComponentRenderer';

interface CanvasContentProps {
  onComponentClick: (component: FormComponent, event: React.MouseEvent) => void;
  onRemoveComponent: (id: string, event: React.MouseEvent) => void;
  onCopyComponent: (component: FormComponent, event: React.MouseEvent) => void;
  onCanvasClick: () => void;
}

const CanvasContent: React.FC<CanvasContentProps> = ({
  onComponentClick,
  onRemoveComponent,
  onCopyComponent,
  onCanvasClick,
}) => {
  const { token } = theme.useToken();
  const { formConfig, selectedComponent, addComponent, insertPosition, setInsertPosition } =
    useFormStore();

  const [, drop] = useDrop({
    accept: DRAG_CONFIG.ACCEPT_TYPE,
    drop: (item: DragItem, monitor) => {
      if (item.type && !monitor.didDrop()) {
        const insertPos = insertPosition;
        if (insertPos) {
          addComponent(item.type, insertPos.index, insertPos.parentId);
        } else {
          addComponent(item.type);
        }
        setInsertPosition(null);
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  return (
    <div
      css={{
        flex: 1,
        overflow: 'auto',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        background: token.colorBgLayout,
        padding: '20px',
        '&::-webkit-scrollbar': { width: '3px', height: '3px' },
        '&::-webkit-scrollbar-track': { background: 'transparent' },
        '&::-webkit-scrollbar-thumb': { background: token.colorBorderSecondary },
        '&::-webkit-scrollbar-thumb:hover': { background: token.colorTextTertiary },
      }}
    >
      {/* 画布纸张 */}
      <div
        css={{
          flex: 1,
          position: 'relative',
          zIndex: 1,
          margin: '0 auto',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          background: token.colorBgContainer,
          border: `1px solid ${token.colorBorderSecondary}`,
          minHeight: '100%',
        }}
      >
        <div
          ref={drop}
          css={{
            flex: 1,
            minHeight: '400px',
            display: formConfig.components.length === 0 ? 'flex' : 'block',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            padding: '16px',
          }}
          onClick={onCanvasClick}
        >
          {formConfig.components.length === 0 ? (
            <div
              css={{
                textAlign: 'center',
                pointerEvents: 'none',
                userSelect: 'none',
              }}
            >
              <DragOutlined
                style={{
                  fontSize: '28px',
                  color: token.colorTextQuaternary,
                  marginBottom: '12px',
                  display: 'block',
                }}
              />
              <div
                css={{
                  fontSize: '12px',
                  color: token.colorTextTertiary,
                  letterSpacing: '0.02em',
                }}
              >
                {TEXT_CONTENT.EMPTY_CANVAS_HINT}
              </div>
            </div>
          ) : (
            <ProForm
              layout={formConfig.layout}
              labelAlign={formConfig.labelAlign}
              size={formConfig.size}
              labelCol={
                formConfig.labelCol !== undefined ? { span: formConfig.labelCol } : undefined
              }
              wrapperCol={
                formConfig.wrapperCol !== undefined ? { span: formConfig.wrapperCol } : undefined
              }
              submitter={false}
              style={{ width: '100%' }}
            >
              <div style={{ width: '100%', display: 'flex', flexDirection: 'column' }}>
                {formConfig.components.map((component, index) => (
                  <React.Fragment key={component.id}>
                    <DroppableComponentRenderer
                      component={component}
                      onSelect={onComponentClick}
                      onRemove={onRemoveComponent}
                      onCopy={onCopyComponent}
                      isSelected={selectedComponent?.id === component.id}
                      index={index}
                      showInsertIndicatorBefore={
                        insertPosition?.index === index && !insertPosition?.parentId
                      }
                      showInsertIndicatorAfter={
                        insertPosition?.index === index + 1 && !insertPosition?.parentId
                      }
                    />
                  </React.Fragment>
                ))}
              </div>
            </ProForm>
          )}
        </div>
      </div>
    </div>
  );
};

export default CanvasContent;
