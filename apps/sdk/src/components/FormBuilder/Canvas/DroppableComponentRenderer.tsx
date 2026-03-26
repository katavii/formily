import { theme } from 'antd';
import React from 'react';
import { useDrop } from 'react-dnd';

import { FormItemRenderer } from '@/components/FormRenderer';
import { useFormStore } from '@/stores/formStore';
import {
  ComponentType,
  type DragItem,
  type FlexContainerProps,
  type FormComponent,
  type ProFormGroupProps,
  type ProFormListProps,
} from '@/types';
import { CopyOutlined, DeleteOutlined } from '@ant-design/icons';
import { type CSSObject } from '@emotion/react';

import { DEFAULT_VALUES, DRAG_CONFIG, STYLE_VALUES, TEXT_CONTENT } from './constants';
import InsertIndicator from './InsertIndicator';

export interface DroppableComponentRendererProps {
  component: FormComponent;
  onSelect: (component: FormComponent, event: React.MouseEvent) => void;
  onRemove: (id: string, event: React.MouseEvent) => void;
  onCopy: (component: FormComponent, event: React.MouseEvent) => void;
  isSelected: boolean;
  index: number;
  parentId?: string;
  showInsertIndicatorBefore?: boolean;
  showInsertIndicatorAfter?: boolean;
}

interface ActionButtonsProps {
  component: FormComponent;
  onCopy: (component: FormComponent, event: React.MouseEvent) => void;
  onRemove: (id: string, event: React.MouseEvent) => void;
  componentActionsStyle: CSSObject;
  actionButtonBase: CSSObject;
  deleteButtonStyle: CSSObject;
}

const ActionButtons: React.FC<ActionButtonsProps> = ({
  component,
  onCopy,
  onRemove,
  componentActionsStyle,
  actionButtonBase,
  deleteButtonStyle,
}) => (
  <div css={componentActionsStyle} className='component-actions'>
    <div
      css={actionButtonBase}
      onClick={(e: React.MouseEvent) => onCopy(component, e)}
      title={TEXT_CONTENT.COPY_TOOLTIP}
    >
      <CopyOutlined />
    </div>
    <div
      css={[actionButtonBase, deleteButtonStyle]}
      onClick={(e: React.MouseEvent) => onRemove(component.id, e)}
      title={TEXT_CONTENT.DELETE_TOOLTIP}
    >
      <DeleteOutlined />
    </div>
  </div>
);

const DroppableComponentRenderer: React.FC<DroppableComponentRendererProps> = ({
  component,
  onSelect,
  onRemove,
  onCopy,
  isSelected,
  index,
  parentId,
  showInsertIndicatorBefore,
  showInsertIndicatorAfter,
}) => {
  const { token } = theme.useToken();
  const { addComponent, insertPosition, setInsertPosition, selectedComponent } = useFormStore();

  const isContainer =
    component.type === ComponentType.FLEX_CONTAINER ||
    component.type === ComponentType.PRO_FORM_GROUP ||
    component.type === ComponentType.PRO_FORM_LIST;

  const [, drop] = useDrop({
    accept: DRAG_CONFIG.ACCEPT_TYPE,
    drop: (item: DragItem, monitor) => {
      if (monitor.didDrop()) return;
      if (item.type) {
        if (isContainer) {
          addComponent(item.type, undefined, component.id);
        } else {
          const insertPos = insertPosition;
          if (insertPos) {
            addComponent(item.type, insertPos.index, insertPos.parentId);
          } else {
            addComponent(item.type, index + 1, parentId);
          }
        }
        setInsertPosition(null);
      }
    },
    hover: (_item: DragItem, monitor) => {
      if (!monitor.isOver({ shallow: DRAG_CONFIG.SHALLOW_DROP })) return;
      // 容器组件（组合、布局）：悬浮时插入到内部末尾
      if (isContainer) {
        setInsertPosition({
          index: component.children?.length ?? 0,
          parentId: component.id,
        });
      } else {
        // 普通组件：插入到其后（父级）
        setInsertPosition({ index: index + 1, parentId });
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver({ shallow: DRAG_CONFIG.SHALLOW_DROP }),
    }),
    canDrop: () => true,
  });

  const actionButtonBase = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    width: '22px',
    height: '22px',
    border: `1px solid ${token.colorBorderSecondary}`,
    background: token.colorBgContainer,
    transition: 'all 0.15s ease',
    fontSize: '12px',
    color: token.colorTextTertiary,
    '&:hover': {
      borderColor: token.colorPrimary,
      color: token.colorPrimary,
      background: token.colorPrimaryBg,
    },
  };

  const componentActionsStyle = {
    position: 'absolute' as const,
    top: '0',
    right: '0',
    display: 'flex',
    gap: '0',
    opacity: 0,
    transition: 'opacity 0.15s ease',
    zIndex: 20,
  };

  const selectedOverlayStyle = {
    outline: `2px solid ${token.colorPrimary}`,
    outlineOffset: '-1px',
  };

  const deleteButtonStyle = {
    '&:hover': {
      borderColor: token.colorError,
      color: token.colorError,
      background: 'rgba(220, 38, 38, 0.05)',
    },
  };

  const renderChildren = () => {
    if (component.children && component.children.length > 0) {
      return component.children.map((child, childIndex) => (
        <DroppableComponentRenderer
          key={child.id}
          component={child}
          onSelect={onSelect}
          onRemove={onRemove}
          onCopy={onCopy}
          isSelected={selectedComponent?.id === child.id}
          index={childIndex}
          parentId={component.id}
          showInsertIndicatorBefore={
            insertPosition?.index === childIndex && insertPosition?.parentId === component.id
          }
          showInsertIndicatorAfter={
            insertPosition?.index === childIndex + 1 && insertPosition?.parentId === component.id
          }
        />
      ));
    }
    return (
      <>
        {insertPosition?.index === 0 && insertPosition?.parentId === component.id && (
          <InsertIndicator isVisible insertIndex={0} insertParentId={component.id} />
        )}
        <div
          style={{
            color: STYLE_VALUES.EMPTY_TEXT_COLOR,
            fontSize: STYLE_VALUES.EMPTY_TEXT_SIZE,
            textAlign: 'center',
            width: '100%',
            fontWeight: STYLE_VALUES.EMPTY_TEXT_WEIGHT,
          }}
        >
          {TEXT_CONTENT.DRAG_HINT}
        </div>
      </>
    );
  };

  if (component.type === ComponentType.FLEX_CONTAINER) {
    const flexProps = component.props as FlexContainerProps;
    return (
      <>
        <InsertIndicator
          isVisible={showInsertIndicatorBefore || false}
          insertIndex={index}
          insertParentId={parentId}
        />
        <div
          ref={drop}
          css={[
            {
              position: 'relative',
              cursor: 'pointer',
              marginBottom: 12,
              '&:hover': {
                background: token.colorPrimaryBg,
              },
              '&:hover .component-actions': {
                opacity: 1,
              },
            },
            isSelected && selectedOverlayStyle,
          ]}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(component, e);
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: flexProps.direction || DEFAULT_VALUES.FLEX_DIRECTION,
              justifyContent: flexProps.justify || DEFAULT_VALUES.FLEX_JUSTIFY,
              alignItems: flexProps.align || DEFAULT_VALUES.FLEX_ALIGN,
              flexWrap: flexProps.wrap || DEFAULT_VALUES.FLEX_WRAP,
              gap: flexProps.gap || DEFAULT_VALUES.FLEX_GAP,
              padding: flexProps.padding || DEFAULT_VALUES.FLEX_PADDING,
              border: flexProps.border || DEFAULT_VALUES.FLEX_BORDER,
              minHeight: flexProps.minHeight || DEFAULT_VALUES.FLEX_MIN_HEIGHT,
              borderRadius: DEFAULT_VALUES.FLEX_BORDER_RADIUS,
              backgroundColor: 'transparent',
              transition: STYLE_VALUES.TRANSITION,
            }}
          >
            {renderChildren()}
          </div>

          {isSelected && (
            <ActionButtons
              component={component}
              onCopy={onCopy}
              onRemove={onRemove}
              componentActionsStyle={componentActionsStyle}
              actionButtonBase={actionButtonBase}
              deleteButtonStyle={deleteButtonStyle}
            />
          )}
        </div>
        <InsertIndicator
          isVisible={showInsertIndicatorAfter || false}
          insertIndex={index + 1}
          insertParentId={parentId}
        />
      </>
    );
  }

  if (component.type === ComponentType.PRO_FORM_GROUP) {
    const groupProps = component.props as ProFormGroupProps;
    return (
      <>
        <InsertIndicator
          isVisible={showInsertIndicatorBefore || false}
          insertIndex={index}
          insertParentId={parentId}
        />
        <div
          ref={drop}
          css={[
            {
              position: 'relative',
              cursor: 'pointer',
              marginBottom: 12,
              '&:hover': {
                background: token.colorPrimaryBg,
              },
              '&:hover .component-actions': {
                opacity: 1,
              },
            },
            isSelected && selectedOverlayStyle,
          ]}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(component, e);
          }}
        >
          <div
            style={{
              border: `1px dashed ${token.colorBorder}`,
              borderRadius: token.borderRadius,
              padding: '8px 12px',
              minHeight: 60,
              transition: STYLE_VALUES.TRANSITION,
            }}
          >
            {groupProps.title && (
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: token.colorTextSecondary,
                  marginBottom: 8,
                  paddingBottom: 6,
                  borderBottom: `1px solid ${token.colorBorderSecondary}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span>{groupProps.title}</span>
                <span
                  css={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    padding: '2px 8px',
                    fontSize: 11,
                    fontWeight: 500,
                    lineHeight: 1.5,
                    color: token.colorPrimary,
                    background: token.colorPrimaryBg,
                    border: `1px solid ${token.colorPrimaryBorder}`,
                    borderRadius: 4,
                    letterSpacing: '0.02em',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      background: token.colorPrimaryBgHover ?? 'rgba(37, 99, 235, 0.09)',
                      borderColor: token.colorPrimary,
                    },
                  }}
                >
                  组合
                </span>
              </div>
            )}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                columnGap: groupProps.gap ?? 8,
              }}
            >
              {renderChildren()}
            </div>
          </div>
          {isSelected && (
            <ActionButtons
              component={component}
              onCopy={onCopy}
              onRemove={onRemove}
              componentActionsStyle={componentActionsStyle}
              actionButtonBase={actionButtonBase}
              deleteButtonStyle={deleteButtonStyle}
            />
          )}
        </div>
        <InsertIndicator
          isVisible={showInsertIndicatorAfter || false}
          insertIndex={index + 1}
          insertParentId={parentId}
        />
      </>
    );
  }

  if (component.type === ComponentType.PRO_FORM_LIST) {
    const listProps = component.props as ProFormListProps;
    return (
      <>
        <InsertIndicator
          isVisible={showInsertIndicatorBefore || false}
          insertIndex={index}
          insertParentId={parentId}
        />
        <div
          ref={drop}
          css={[
            {
              position: 'relative',
              cursor: 'pointer',
              marginBottom: 12,
              '&:hover': {
                background: token.colorPrimaryBg,
              },
              '&:hover .component-actions': {
                opacity: 1,
              },
            },
            isSelected && selectedOverlayStyle,
          ]}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(component, e);
          }}
        >
          <div
            style={{
              border: `1px dashed ${token.colorBorder}`,
              borderRadius: token.borderRadius,
              padding: '8px 12px',
              minHeight: 60,
              transition: STYLE_VALUES.TRANSITION,
            }}
          >
            {(component.label || listProps.label) && (
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: token.colorTextSecondary,
                  marginBottom: 8,
                  paddingBottom: 6,
                  borderBottom: `1px solid ${token.colorBorderSecondary}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span>{component.label || listProps.label}</span>
                <span
                  css={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    padding: '2px 8px',
                    fontSize: 11,
                    fontWeight: 500,
                    lineHeight: 1.5,
                    color: token.colorPrimary,
                    background: token.colorPrimaryBg,
                    border: `1px solid ${token.colorPrimaryBorder}`,
                    borderRadius: 4,
                    letterSpacing: '0.02em',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      background: token.colorPrimaryBgHover ?? 'rgba(37, 99, 235, 0.09)',
                      borderColor: token.colorPrimary,
                    },
                  }}
                >
                  动态表单
                </span>
              </div>
            )}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                columnGap: listProps.gap ?? 8,
              }}
            >
              {renderChildren()}
            </div>
          </div>
          {isSelected && (
            <ActionButtons
              component={component}
              onCopy={onCopy}
              onRemove={onRemove}
              componentActionsStyle={componentActionsStyle}
              actionButtonBase={actionButtonBase}
              deleteButtonStyle={deleteButtonStyle}
            />
          )}
        </div>
        <InsertIndicator
          isVisible={showInsertIndicatorAfter || false}
          insertIndex={index + 1}
          insertParentId={parentId}
        />
      </>
    );
  }

  return (
    <>
      <InsertIndicator
        isVisible={showInsertIndicatorBefore || false}
        insertIndex={index}
        insertParentId={parentId}
      />
      <div
        ref={drop}
        css={[
          {
            position: 'relative',
            cursor: 'pointer',
            transition: 'background 0.15s ease',
            '&:hover': {
              background: token.colorPrimaryBg,
            },
            '&:hover .component-actions': {
              opacity: 1,
            },
          },
          isSelected && selectedOverlayStyle,
        ]}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(component, e);
        }}
        style={{
          background: isSelected ? token.colorPrimaryBg : 'transparent',
        }}
      >
        <FormItemRenderer component={component} disabled={false} />
        {isSelected && (
          <ActionButtons
            component={component}
            onCopy={onCopy}
            onRemove={onRemove}
            componentActionsStyle={componentActionsStyle}
            actionButtonBase={actionButtonBase}
            deleteButtonStyle={deleteButtonStyle}
          />
        )}
      </div>
      <InsertIndicator
        isVisible={showInsertIndicatorAfter || false}
        insertIndex={index + 1}
        insertParentId={parentId}
      />
    </>
  );
};

export default DroppableComponentRenderer;
