import { Button, Card, Divider } from 'antd';
import type { Rule } from 'antd/es/form';
import React, { type ReactElement } from 'react';

import {
  ComponentType,
  type ButtonProps,
  type DividerProps,
  type FlexContainerProps,
  type FormComponent,
  type FormRule,
  type ProFormCheckboxProps,
  type ProFormDateProps,
  type ProFormDateRangeProps,
  type ProFormDigitProps,
  type ProFormGroupProps,
  type ProFormListProps,
  type ProFormRadioProps,
  type ProFormSelectProps,
  type ProFormSwitchProps,
  type ProFormTextAreaProps,
  type ProFormTextProps,
  type TextProps,
} from '@/types';
import {
  ProFormCheckbox,
  ProFormDatePicker,
  ProFormDateRangePicker,
  ProFormDigit,
  ProFormGroup,
  ProFormList,
  ProFormRadio,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';

import { DEFAULT_VALUES, HINT_TEXTS, NON_FORM_ITEM_COMPONENTS, STYLE_CONFIG } from './constants';

/** 将配置中的规则转为 antd Rule；多选框值为数组，必填需按数组校验（与 antd Checkbox.Group 文档一致） */
function mapFormRulesToAntdRules(
  _componentType: ComponentType,
  rules?: FormRule[]
): Rule[] | undefined {
  if (!rules?.length) return undefined;
  return rules.map((rule): Rule => {
    const item: Record<string, unknown> = {};
    if (rule.required !== undefined) item.required = rule.required;
    if (rule.message !== undefined) item.message = rule.message;
    if (rule.min !== undefined) item.min = rule.min;
    if (rule.max !== undefined) item.max = rule.max;
    if (rule.pattern) item.pattern = new RegExp(rule.pattern);
    return item as Rule;
  });
}

interface FormRendererProps {
  component: FormComponent;
  value?: unknown;
  onChange?: (value: unknown) => void;
  disabled?: boolean;
}

export const FormRenderer: React.FC<FormRendererProps> = ({
  component,
  onChange: _onChange,
  disabled = false,
}) => {
  const { type, props, style, label, name, rules } = component;

  const fieldCommonProps = {
    label,
    name: name,
    rules: mapFormRulesToAntdRules(type, rules),
  };

  const renderComponent = () => {
    switch (type) {
      case ComponentType.BUTTON: {
        const p = props as ButtonProps;
        return (
          <Button
            type={p.type}
            size={p.size}
            disabled={disabled}
            style={style}
            onClick={() => _onChange?.('clicked')}
          >
            {p.text || DEFAULT_VALUES.BUTTON_TEXT}
          </Button>
        );
      }

      case ComponentType.DIVIDER: {
        const p = props as DividerProps;
        return (
          <Divider orientation={p.orientation} style={style}>
            {p.text}
          </Divider>
        );
      }

      case ComponentType.TEXT: {
        const p = props as TextProps;
        return (
          <div
            style={{
              fontSize: p.fontSize || DEFAULT_VALUES.TEXT_FONT_SIZE,
              color: p.color || DEFAULT_VALUES.TEXT_COLOR,
              fontWeight: p.fontWeight || DEFAULT_VALUES.TEXT_FONT_WEIGHT,
              marginTop: p.marginTop ?? 0,
              marginRight: p.marginRight ?? 0,
              marginBottom: p.marginBottom ?? 0,
              marginLeft: p.marginLeft ?? 0,
              ...style,
            }}
          >
            {p.text || DEFAULT_VALUES.TEXT_CONTENT}
          </div>
        );
      }

      case ComponentType.FLEX_CONTAINER: {
        const p = props as FlexContainerProps;
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: p.direction || DEFAULT_VALUES.FLEX_DIRECTION,
              justifyContent: p.justify || DEFAULT_VALUES.FLEX_JUSTIFY,
              alignItems: p.align || DEFAULT_VALUES.FLEX_ALIGN,
              flexWrap: p.wrap || DEFAULT_VALUES.FLEX_WRAP,
              gap: p.gap || DEFAULT_VALUES.FLEX_GAP,
              padding: p.padding || DEFAULT_VALUES.FLEX_PADDING,
              border: p.border || DEFAULT_VALUES.FLEX_BORDER,
              minHeight: p.minHeight || DEFAULT_VALUES.FLEX_MIN_HEIGHT,
              borderRadius: DEFAULT_VALUES.FLEX_BORDER_RADIUS,
              ...style,
            }}
          >
            {component.children && component.children.length > 0 ? (
              component.children.map((child) => (
                <FormRenderer key={child.id} component={child} disabled={disabled} />
              ))
            ) : (
              <div
                style={{
                  color: STYLE_CONFIG.EMPTY_COLOR,
                  fontSize: STYLE_CONFIG.EMPTY_FONT_SIZE,
                }}
              >
                {HINT_TEXTS.DRAG_COMPONENTS_HERE}
              </div>
            )}
          </div>
        );
      }

      // ProForm 组件
      case ComponentType.PRO_FORM_TEXT: {
        const p = props as ProFormTextProps;
        return (
          <ProFormText
            placeholder={p.placeholder}
            width={p.width}
            {...fieldCommonProps}
            disabled={disabled}
            style={style}
            fieldProps={{ allowClear: p.allowClear }}
          />
        );
      }

      case ComponentType.PRO_FORM_TEXTAREA: {
        const p = props as ProFormTextAreaProps;
        return (
          <ProFormTextArea
            placeholder={p.placeholder}
            width={p.width}
            {...fieldCommonProps}
            disabled={disabled}
            style={style}
            fieldProps={{ allowClear: p.allowClear, rows: p.rows }}
          />
        );
      }

      case ComponentType.PRO_FORM_SELECT: {
        const p = props as ProFormSelectProps;
        return (
          <ProFormSelect
            placeholder={p.placeholder}
            width={p.width}
            allowClear={p.allowClear}
            {...fieldCommonProps}
            {...(p.initialValue !== undefined ? { initialValue: p.initialValue } : {})}
            disabled={disabled}
            style={style}
            options={p.options?.map((option) => ({
              label: option.label,
              value: option.value,
            }))}
          />
        );
      }

      case ComponentType.PRO_FORM_RADIO: {
        const p = props as ProFormRadioProps;
        return (
          <ProFormRadio.Group
            {...fieldCommonProps}
            {...(p.initialValue !== undefined ? { initialValue: p.initialValue } : {})}
            disabled={disabled}
            style={style}
            options={p.options?.map((option) => ({
              label: option.label,
              value: option.value,
            }))}
          />
        );
      }

      case ComponentType.PRO_FORM_CHECKBOX: {
        const p = props as ProFormCheckboxProps;
        return (
          <ProFormCheckbox.Group
            {...fieldCommonProps}
            disabled={disabled}
            style={style}
            options={p.options?.map((option) => ({
              label: option.label,
              value: option.value,
            }))}
          />
        );
      }

      case ComponentType.PRO_FORM_DATE: {
        const p = props as ProFormDateProps;
        const showTime = p.showTime === true;
        return (
          <ProFormDatePicker
            placeholder={p.placeholder}
            width={p.width}
            allowClear={p.allowClear}
            fieldProps={{
              showTime,
              ...(showTime ? { format: 'YYYY-MM-DD HH:mm:ss' } : {}),
            }}
            {...fieldCommonProps}
            disabled={disabled}
            style={style}
          />
        );
      }

      case ComponentType.PRO_FORM_DATE_RANGE: {
        const p = props as ProFormDateRangeProps;
        const showTime = p.showTime === true;
        return (
          <ProFormDateRangePicker
            width={p.width}
            allowClear={p.allowClear}
            fieldProps={{
              showTime,
              ...(showTime ? { format: 'YYYY-MM-DD HH:mm:ss' } : {}),
            }}
            {...fieldCommonProps}
            disabled={disabled}
            style={style}
          />
        );
      }

      case ComponentType.PRO_FORM_DIGIT: {
        const p = props as ProFormDigitProps;
        return (
          <ProFormDigit
            placeholder={p.placeholder}
            width={p.width}
            min={p.min}
            max={p.max}
            {...fieldCommonProps}
            disabled={disabled}
            style={style}
          />
        );
      }

      case ComponentType.PRO_FORM_SWITCH: {
        const p = props as ProFormSwitchProps;
        return (
          <ProFormSwitch
            fieldProps={{
              checkedChildren: p.checkedChildren,
              unCheckedChildren: p.unCheckedChildren,
            }}
            {...fieldCommonProps}
            {...(p.initialValue !== undefined ? { initialValue: p.initialValue } : {})}
            disabled={disabled}
            style={style}
          />
        );
      }

      case ComponentType.PRO_FORM_GROUP: {
        const p = props as ProFormGroupProps;
        return (
          <ProFormGroup style={style}>
            {component.children && component.children.length > 0 ? (
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  columnGap: p.gap ?? 8,
                }}
              >
                {component.children.map((child) => (
                  <FormRenderer key={child.id} component={child} disabled={disabled} />
                ))}
              </div>
            ) : (
              <div
                style={{
                  color: STYLE_CONFIG.EMPTY_COLOR,
                  fontSize: STYLE_CONFIG.EMPTY_FONT_SIZE,
                }}
              >
                {HINT_TEXTS.DRAG_COMPONENTS_HERE}
              </div>
            )}
          </ProFormGroup>
        );
      }

      case ComponentType.PRO_FORM_LIST: {
        const p = props as ProFormListProps;
        return (
          <ProFormList
            name={name}
            label={label}
            alwaysShowItemLabel={p.alwaysShowItemLabel ?? true}
            itemRender={({ listDom, action }, { index }) =>
              p.displayMode === 'card' ? (
                <Card
                  size='small'
                  title={`第 ${index + 1} 项`}
                  extra={React.cloneElement(action as ReactElement, {
                    style: {
                      height: 'auto',
                      lineHeight: 1,
                      margin: 0,
                    },
                  })}
                  style={{ marginBottom: 12, ...style }}
                  bodyStyle={{ padding: 12 }}
                >
                  {listDom}
                </Card>
              ) : (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: 12,
                  }}
                >
                  {listDom}
                  {React.cloneElement(action as ReactElement, {
                    style: { alignItems: 'center' },
                  })}
                </div>
              )
            }
            creatorButtonProps={{
              creatorButtonText:
                p.creatorButtonText ?? p.creatorButtonProps?.creatorButtonText ?? '新增一行',
              ...p.creatorButtonProps,
            }}
            min={p.min}
            max={p.max}
            style={p.displayMode === 'card' ? undefined : style}
          >
            {(meta) =>
              component.children && component.children.length > 0 ? (
                <div
                  key={meta.key}
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: p.gap ?? 8,
                  }}
                >
                  {component.children.map((child) => (
                    <FormItemRenderer key={child.id} component={child} disabled={disabled} />
                  ))}
                </div>
              ) : (
                <div
                  key={meta.key}
                  style={{
                    color: STYLE_CONFIG.EMPTY_COLOR,
                    fontSize: STYLE_CONFIG.EMPTY_FONT_SIZE,
                  }}
                >
                  {HINT_TEXTS.DRAG_COMPONENTS_HERE}
                </div>
              )
            }
          </ProFormList>
        );
      }

      default:
        return <div>{HINT_TEXTS.UNKNOWN_COMPONENT}</div>;
    }
  };

  return renderComponent();
};

// 带表单项包装的渲染器
interface FormItemRendererProps extends FormRendererProps {
  showLabel?: boolean;
}

export const FormItemRenderer: React.FC<FormItemRendererProps> = ({
  component,
  value,
  onChange,
  disabled,
}) => {
  const { type } = component;

  // 不需要表单项包装的组件
  if (NON_FORM_ITEM_COMPONENTS.includes(type)) {
    return (
      <FormRenderer component={component} value={value} onChange={onChange} disabled={disabled} />
    );
  }

  return (
    <FormRenderer component={component} value={value} onChange={onChange} disabled={disabled} />
  );
};
