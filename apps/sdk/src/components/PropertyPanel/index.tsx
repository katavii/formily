import {
  Button,
  ColorPicker,
  Form,
  Input,
  InputNumber,
  message,
  Select,
  Switch,
  theme,
  Typography,
} from 'antd';
import React from 'react';

import { COMPONENT_CONFIGS as componentConfigs } from '@/components/ComponentLibrary/constants';
import { useFormStore } from '@/stores/formStore';
import { antdCls } from '@/theme';
import {
  ComponentType,
  type ConfigField,
  type ProFormSwitchProps,
  type SelectOption,
} from '@/types';
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';

import {
  BUTTON_TEXTS,
  COMPONENT_SIZE_OPTIONS,
  DEFAULT_OPTION_TEMPLATE,
  DEFAULT_VALUE_OPTION_COMPONENTS,
  FORM_FIELD_LABELS,
  FORM_LAYOUT_OPTIONS,
  LABEL_ALIGN_OPTIONS,
  NO_REQUIRED_CONFIG_COMPONENTS,
  OPTION_CONFIGURABLE_COMPONENTS,
  OPTION_EDITOR_MESSAGES,
  PLACEHOLDER_TEXTS,
  VALIDATION_MESSAGES,
  WIDTH_CUSTOM_VALUE,
  WIDTH_PRESET_OPTIONS,
} from './constants';

const { TextArea } = Input;
const { Text: TypographyText } = Typography;

/** 将 name 转为属性面板里可编辑的字符串（数组用点连接） */
function getFieldNameDisplay(name: string | string[] | undefined): string {
  if (!name) return '';
  return Array.isArray(name) ? name.join('.') : name;
}

/**
 * 失焦时写入 store：点分隔转为路径数组，与 ProForm name 一致。
 * 输入过程中不能对含 `.` 的字符串做 split（否则 `foo.` 会变成 `['foo']`，点号无法键入）。
 */
function parseFieldNameInput(value: string): string | string[] | undefined {
  if (!value.includes('.')) {
    return value || undefined;
  }
  const parts = value
    .split('.')
    .map((s) => s.trim())
    .filter(Boolean);
  return parts.length > 0 ? parts : undefined;
}

export const PropertyPanel: React.FC = () => {
  const { token } = theme.useToken();
  const { selectedComponent, updateComponent, formConfig, setFormConfig } = useFormStore();
  const [form] = Form.useForm();

  const nameFromStore = selectedComponent ? getFieldNameDisplay(selectedComponent.name) : '';
  const [fieldNameDraft, setFieldNameDraft] = React.useState(nameFromStore);

  React.useEffect(() => {
    setFieldNameDraft(nameFromStore);
  }, [selectedComponent?.id, nameFromStore]);

  const getComponentConfig = (type: ComponentType) => {
    return componentConfigs.find((config) => config.type === type);
  };

  const handleBasicChange = (field: string, value: unknown) => {
    if (selectedComponent) {
      updateComponent(selectedComponent.id, { [field]: value });
    }
  };

  const commitFieldNameFromDraft = () => {
    if (!selectedComponent) return;
    const parsed = parseFieldNameInput(fieldNameDraft);
    updateComponent(selectedComponent.id, { name: parsed ?? '' });
  };

  const handlePropsChange = (field: string, value: unknown) => {
    if (selectedComponent) {
      updateComponent(selectedComponent.id, {
        props: { ...selectedComponent.props, [field]: value },
      });
    }
  };

  const handleOptionsChange = (options: SelectOption[]) => {
    if (!selectedComponent) return;
    const allowed = new Set(options.map((o) => o.value));
    const curInit = (selectedComponent.props as { initialValue?: string | number }).initialValue;
    const stripDefault = curInit !== undefined && !allowed.has(curInit);
    updateComponent(selectedComponent.id, {
      props: {
        ...selectedComponent.props,
        options,
        ...(stripDefault ? { initialValue: undefined } : {}),
      },
    });
  };

  const getCurrentOptions = (): SelectOption[] => {
    const opts = selectedComponent?.props.options;
    return Array.isArray(opts) ? (opts as SelectOption[]) : [];
  };

  /** 是否存在未填写的选项标签或取值（去首尾空白后为空则视为未填写） */
  const optionsHaveIncompleteEntry = (options: SelectOption[]): boolean => {
    return options.some((opt) => {
      const labelOk = String(opt.label ?? '').trim() !== '';
      const v = opt.value;
      const valueOk =
        v !== undefined &&
        v !== null &&
        !(typeof v === 'number' && Number.isNaN(v)) &&
        !(typeof v === 'string' && v.trim() === '');
      return !labelOk || !valueOk;
    });
  };

  const addOption = () => {
    const currentOptions = getCurrentOptions();
    if (optionsHaveIncompleteEntry(currentOptions)) {
      message.warning(OPTION_EDITOR_MESSAGES.INCOMPLETE_BEFORE_ADD);
      return;
    }
    const newOption: SelectOption = {
      label: `${DEFAULT_OPTION_TEMPLATE.labelPrefix}${currentOptions.length + 1}`,
      value: `${DEFAULT_OPTION_TEMPLATE.valuePrefix}${currentOptions.length + 1}`,
    };
    handleOptionsChange([...currentOptions, newOption]);
  };

  const removeOption = (index: number) => {
    const currentOptions = getCurrentOptions();
    const newOptions = currentOptions.filter((_, i: number) => i !== index);
    handleOptionsChange(newOptions);
  };

  const updateOption = (index: number, field: string, value: string) => {
    const currentOptions = [...getCurrentOptions()];
    currentOptions[index] = { ...currentOptions[index], [field]: value };
    handleOptionsChange(currentOptions);
  };

  const handleFormConfigChange = (field: string, value: unknown) => {
    setFormConfig({ [field]: value });
  };

  const renderConfigField = (field: ConfigField) => {
    const value = selectedComponent?.props[field.key];

    // 宽度字段：支持预设选择 + 自定义数字输入
    if (field.key === 'width' && field.type === 'select') {
      const isCustom = typeof value === 'number';
      const selectValue = isCustom
        ? WIDTH_CUSTOM_VALUE
        : ((value as string | undefined) ?? (field.defaultValue as string | undefined) ?? 'md');
      return (
        <div css={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <Select
            value={selectValue}
            onChange={(val) => {
              if (val === WIDTH_CUSTOM_VALUE) {
                handlePropsChange(field.key, 200);
              } else {
                handlePropsChange(field.key, val);
              }
            }}
            placeholder={PLACEHOLDER_TEXTS.SELECT_PLACEHOLDER}
            style={{ width: '100%' }}
          >
            {(field.options ?? WIDTH_PRESET_OPTIONS).map((option) => (
              <Select.Option key={String(option.value)} value={option.value}>
                {option.label}
              </Select.Option>
            ))}
            <Select.Option value={WIDTH_CUSTOM_VALUE}>自定义</Select.Option>
          </Select>
          {selectValue === WIDTH_CUSTOM_VALUE && (
            <InputNumber
              value={isCustom ? (value as number) : undefined}
              onChange={(val) => handlePropsChange(field.key, val)}
              style={{ width: '100%' }}
              placeholder='输入像素值'
              min={1}
            />
          )}
        </div>
      );
    }

    switch (field.type) {
      case 'input':
        return (
          <Input
            value={value as string | undefined}
            onChange={(e) => handlePropsChange(field.key, e.target.value)}
            placeholder={field.defaultValue as string | undefined}
          />
        );
      case 'textarea':
        return (
          <TextArea
            value={value as string | undefined}
            onChange={(e) => handlePropsChange(field.key, e.target.value)}
            placeholder={field.defaultValue as string | undefined}
            rows={3}
          />
        );
      case 'select':
        return (
          <Select
            value={value as string | number | undefined}
            onChange={(val) => handlePropsChange(field.key, val)}
            placeholder={PLACEHOLDER_TEXTS.SELECT_PLACEHOLDER}
            style={{ width: '100%' }}
          >
            {field.options?.map((option) => (
              <Select.Option key={String(option.value)} value={option.value}>
                {option.label}
              </Select.Option>
            ))}
          </Select>
        );
      case 'switch':
        return (
          <Switch
            checked={(value as boolean | undefined) ?? (field.defaultValue as boolean | undefined)}
            onChange={(checked) => handlePropsChange(field.key, checked)}
          />
        );
      case 'number':
        return (
          <InputNumber
            value={value as number | null | undefined}
            onChange={(val) => handlePropsChange(field.key, val)}
            style={{ width: '100%' }}
            placeholder={String(field.defaultValue ?? '')}
          />
        );
      case 'color':
        return (
          <ColorPicker
            value={value as string | undefined}
            onChange={(color) => handlePropsChange(field.key, color.toHexString())}
          />
        );
      default:
        return null;
    }
  };

  const renderOptionsEditor = () => {
    const currentOptions = getCurrentOptions();
    if (!selectedComponent?.props.options) return null;

    return (
      <div
        css={{
          marginTop: '6px',
          padding: '6px',
          background: token.colorFillQuaternary,
          borderRadius: `${token.borderRadiusSM}px`,
          border: `1px solid ${token.colorBorderSecondary}`,
        }}
      >
        <div
          css={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '6px',
          }}
        >
          <TypographyText
            css={{ fontSize: '11px', fontWeight: 600, color: token.colorTextSecondary }}
          >
            {FORM_FIELD_LABELS.OPTIONS_CONFIG}
          </TypographyText>
          <Button
            type='text'
            size='small'
            icon={<PlusOutlined style={{ fontSize: 10 }} />}
            onClick={addOption}
            css={{
              height: '22px',
              padding: '0 6px',
              fontSize: '11px',
              color: token.colorPrimary,
              '&:hover': { background: token.colorPrimaryBg },
            }}
          >
            {BUTTON_TEXTS.ADD_OPTION}
          </Button>
        </div>
        <div css={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {currentOptions.map((option: SelectOption, index: number) => (
            <div
              key={index}
              css={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                padding: '4px 6px',
                border: `1px solid ${token.colorBorderSecondary}`,
                borderRadius: `${token.borderRadiusSM}px`,
                background: token.colorBgContainer,
                transition: 'border-color 0.15s',
                '&:hover': { borderColor: token.colorPrimary },
                [antdCls('input')]: {
                  fontSize: '12px',
                  height: '24px',
                  padding: '0 6px',
                  border: 'none',
                  background: 'transparent',
                  boxShadow: 'none',
                  '&:focus': { boxShadow: 'none' },
                },
              }}
            >
              <span
                css={{
                  fontSize: '10px',
                  color: token.colorTextQuaternary,
                  fontWeight: 600,
                  minWidth: '14px',
                  textAlign: 'center',
                  flexShrink: 0,
                }}
              >
                {index + 1}
              </span>
              <Input
                placeholder={PLACEHOLDER_TEXTS.OPTION_LABEL}
                value={option.label}
                onChange={(e) => updateOption(index, 'label', e.target.value)}
                style={{ flex: 1 }}
              />
              <span css={{ fontSize: '10px', color: token.colorTextQuaternary, flexShrink: 0 }}>
                /
              </span>
              <Input
                placeholder={PLACEHOLDER_TEXTS.OPTION_VALUE}
                value={option.value}
                onChange={(e) => updateOption(index, 'value', e.target.value)}
                style={{ flex: 1 }}
              />
              <Button
                type='text'
                size='small'
                icon={<DeleteOutlined style={{ fontSize: 10 }} />}
                onClick={() => removeOption(index)}
                css={{
                  width: '20px',
                  height: '20px',
                  minWidth: '20px',
                  padding: 0,
                  flexShrink: 0,
                  color: token.colorTextQuaternary,
                  '&:hover': { color: token.colorError, background: token.colorErrorBg },
                }}
              />
            </div>
          ))}
        </div>
      </div>
    );
  };

  const panelCss = {
    height: '100%',
    display: 'flex',
    flexDirection: 'column' as const,
    background: token.colorBgContainer,
    overflow: 'hidden',
  };

  const sectionLabelCss = {
    fontSize: '12px',
    fontWeight: 600,
    color: token.colorTextTertiary,
    letterSpacing: '0.07em',
    textTransform: 'uppercase' as const,
    padding: '10px 12px 6px',
    borderBottom: `1px solid ${token.colorBorderSecondary}`,
    marginBottom: '4px',
  };

  const propertyPanelControlSelectors = [
    antdCls('input'),
    antdCls('input-number'),
    antdCls('select-selector'),
    antdCls('picker'),
  ].join(', ');

  const scrollBodyCss = {
    flex: 1,
    overflowY: 'auto' as const,
    padding: '8px 12px',
    '&::-webkit-scrollbar': { width: '3px' },
    '&::-webkit-scrollbar-track': { background: 'transparent' },
    '&::-webkit-scrollbar-thumb': { background: token.colorBorderSecondary },
    '&::-webkit-scrollbar-thumb:hover': { background: token.colorTextTertiary },
    '.property-panel-form': {
      marginBottom: '10px',
      [antdCls('form-item-label')]: {
        paddingBottom: '3px',
        '> label': {
          fontSize: '11px',
          color: token.colorTextSecondary,
          fontWeight: 500,
          height: 'auto',
        },
      },
      [propertyPanelControlSelectors]: {
        fontSize: '12px',
        borderRadius: `${token.borderRadius}px`,
        border: `1px solid ${token.colorBorderSecondary}`,
        background: token.colorBgElevated,
        '&:hover': { borderColor: token.colorPrimary },
      },
    },
  };

  if (!selectedComponent) {
    return (
      <div css={panelCss}>
        <div
          css={{
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            padding: '0 12px',
            borderBottom: `1px solid ${token.colorBorderSecondary}`,
            flexShrink: 0,
          }}
        >
          <span
            css={{
              fontSize: '12px',
              fontWeight: 500,
              color: token.colorTextTertiary,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            表单配置
          </span>
        </div>
        <div css={scrollBodyCss}>
          <Form layout='vertical' className='property-panel-form'>
            <Form.Item label={FORM_FIELD_LABELS.FORM_TITLE}>
              <Input
                value={formConfig.title}
                onChange={(e) => handleFormConfigChange('title', e.target.value)}
                placeholder={PLACEHOLDER_TEXTS.FORM_TITLE}
              />
            </Form.Item>
            <Form.Item label={FORM_FIELD_LABELS.FORM_DESCRIPTION}>
              <TextArea
                value={formConfig.description}
                onChange={(e) => handleFormConfigChange('description', e.target.value)}
                placeholder={PLACEHOLDER_TEXTS.FORM_DESCRIPTION}
                rows={3}
              />
            </Form.Item>
            <Form.Item label={FORM_FIELD_LABELS.FORM_LAYOUT}>
              <Select
                value={formConfig.layout}
                onChange={(value) => handleFormConfigChange('layout', value)}
                style={{ width: '100%' }}
              >
                {FORM_LAYOUT_OPTIONS.map((option) => (
                  <Select.Option key={option.value} value={option.value}>
                    {option.label}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
            <Form.Item label={FORM_FIELD_LABELS.LABEL_ALIGN}>
              <Select
                value={formConfig.labelAlign}
                onChange={(value) => handleFormConfigChange('labelAlign', value)}
                style={{ width: '100%' }}
              >
                {LABEL_ALIGN_OPTIONS.map((option) => (
                  <Select.Option key={option.value} value={option.value}>
                    {option.label}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
            <Form.Item label={FORM_FIELD_LABELS.COMPONENT_SIZE}>
              <Select
                value={formConfig.size}
                onChange={(value) => handleFormConfigChange('size', value)}
                style={{ width: '100%' }}
              >
                {COMPONENT_SIZE_OPTIONS.map((option) => (
                  <Select.Option key={option.value} value={option.value}>
                    {option.label}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
            <Form.Item label={FORM_FIELD_LABELS.LABEL_COL}>
              <InputNumber
                value={formConfig.labelCol}
                onChange={(val) => handleFormConfigChange('labelCol', val)}
                min={1}
                max={23}
                style={{ width: '100%' }}
                addonAfter='/ 24'
              />
            </Form.Item>
            <Form.Item label={FORM_FIELD_LABELS.WRAPPER_COL}>
              <InputNumber
                value={formConfig.wrapperCol}
                onChange={(val) => handleFormConfigChange('wrapperCol', val)}
                min={1}
                max={23}
                style={{ width: '100%' }}
                addonAfter='/ 24'
              />
            </Form.Item>
          </Form>
        </div>
      </div>
    );
  }

  const componentConfig = getComponentConfig(selectedComponent.type);
  const switchInitialForDefault =
    selectedComponent.type === ComponentType.PRO_FORM_SWITCH
      ? (selectedComponent.props as ProFormSwitchProps).initialValue
      : undefined;
  const switchDefaultSelectValue =
    switchInitialForDefault === true ? 'on' : switchInitialForDefault === false ? 'off' : undefined;

  return (
    <div css={panelCss}>
      {/* 头部 */}
      <div
        css={{
          height: '40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 12px',
          borderBottom: `1px solid ${token.colorBorderSecondary}`,
          flexShrink: 0,
        }}
      >
        <span
          css={{
            fontSize: '11px',
            fontWeight: 600,
            color: token.colorTextTertiary,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
          }}
        >
          属性
        </span>
        <span
          css={{
            fontSize: '11px',
            color: token.colorPrimary,
            background: token.colorPrimaryBg,
            padding: '1px 6px',
            border: `1px solid ${token.colorPrimaryBorder}`,
            borderRadius: `${token.borderRadius}px`,
            fontWeight: 500,
          }}
        >
          {selectedComponent.type}
        </span>
      </div>

      <div css={scrollBodyCss}>
        <Form layout='vertical' form={form} className='property-panel-form'>
          {/* 基础属性 */}
          <div css={sectionLabelCss}>基础</div>
          {selectedComponent.type === ComponentType.PRO_FORM_GROUP ? (
            <Form.Item label={FORM_FIELD_LABELS.GROUP_TITLE}>
              <Input
                value={selectedComponent.props?.title as string | undefined}
                onChange={(e) => handlePropsChange('title', e.target.value)}
                placeholder='组合标题'
              />
            </Form.Item>
          ) : (
            <>
              <Form.Item label={FORM_FIELD_LABELS.COMPONENT_LABEL}>
                <Input
                  value={selectedComponent.label}
                  onChange={(e) => handleBasicChange('label', e.target.value)}
                  placeholder={PLACEHOLDER_TEXTS.COMPONENT_LABEL}
                />
              </Form.Item>
              <Form.Item label={FORM_FIELD_LABELS.FIELD_NAME}>
                <Input
                  value={fieldNameDraft}
                  onChange={(e) => setFieldNameDraft(e.target.value)}
                  onBlur={commitFieldNameFromDraft}
                  placeholder={PLACEHOLDER_TEXTS.FIELD_NAME}
                />
              </Form.Item>
            </>
          )}

          {/* 组件属性 */}
          {componentConfig && componentConfig.configSchema.length > 0 && (
            <>
              <div css={{ ...sectionLabelCss, marginTop: '8px' }}>属性</div>
              {componentConfig.configSchema.map((field) => (
                <Form.Item key={field.key} label={field.label}>
                  {renderConfigField(field)}
                </Form.Item>
              ))}
              {selectedComponent.type === ComponentType.PRO_FORM_SWITCH && (
                <Form.Item label={FORM_FIELD_LABELS.DEFAULT_VALUE}>
                  <Select
                    allowClear
                    placeholder={PLACEHOLDER_TEXTS.DEFAULT_VALUE_PLACEHOLDER}
                    value={switchDefaultSelectValue}
                    onChange={(v) => {
                      if (v === undefined || v === null) {
                        handlePropsChange('initialValue', undefined);
                      } else {
                        handlePropsChange('initialValue', v === 'on');
                      }
                    }}
                    style={{ width: '100%' }}
                  >
                    <Select.Option value='off'>关闭</Select.Option>
                    <Select.Option value='on'>开启</Select.Option>
                  </Select>
                </Form.Item>
              )}
            </>
          )}

          {/* 选项配置 */}
          {OPTION_CONFIGURABLE_COMPONENTS.includes(selectedComponent.type) && (
            <>
              <div css={{ ...sectionLabelCss, marginTop: '8px' }}>选项</div>
              {renderOptionsEditor()}
              {DEFAULT_VALUE_OPTION_COMPONENTS.includes(selectedComponent.type) && (
                <Form.Item
                  label={FORM_FIELD_LABELS.DEFAULT_VALUE}
                  style={{ marginBottom: 0, marginTop: 10 }}
                >
                  <Select
                    allowClear
                    placeholder={PLACEHOLDER_TEXTS.DEFAULT_VALUE_PLACEHOLDER}
                    value={
                      (selectedComponent.props as { initialValue?: string | number }).initialValue
                    }
                    onChange={(v) => handlePropsChange('initialValue', v)}
                    disabled={getCurrentOptions().length === 0}
                    style={{ width: '100%' }}
                  >
                    {getCurrentOptions().map((opt) => (
                      <Select.Option key={String(opt.value)} value={opt.value}>
                        {opt.label}
                      </Select.Option>
                    ))}
                  </Select>
                </Form.Item>
              )}
            </>
          )}

          {/* 校验规则 */}
          {!NO_REQUIRED_CONFIG_COMPONENTS.includes(selectedComponent.type) && (
            <>
              <div css={{ ...sectionLabelCss, marginTop: '8px' }}>校验</div>
              <Form.Item label={FORM_FIELD_LABELS.REQUIRED}>
                <Switch
                  checked={selectedComponent.rules?.[0]?.required || false}
                  onChange={(checked) => {
                    const rules = checked
                      ? [{ required: true, message: VALIDATION_MESSAGES.REQUIRED }]
                      : [];
                    handleBasicChange('rules', rules);
                  }}
                />
              </Form.Item>
            </>
          )}
        </Form>
      </div>
    </div>
  );
};
