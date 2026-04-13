import dayjs, { type Dayjs } from 'dayjs';

import {
  ComponentType,
  type FormComponent,
  type FormConfig,
  type ProFormCheckboxProps,
  type ProFormDateProps,
  type ProFormDateRangeProps,
  type ProFormDigitProps,
  type ProFormListProps,
  type ProFormRadioProps,
  type ProFormSelectProps,
  type ProFormSwitchProps,
} from '@/types';

/** 不产生表单字段、仅容器或展示的组件 */
const CONTAINER_OR_DISPLAY_TYPES = new Set<ComponentType>([
  ComponentType.BUTTON,
  ComponentType.DIVIDER,
  ComponentType.TEXT,
  ComponentType.FLEX_CONTAINER,
  ComponentType.PRO_FORM_GROUP,
]);

const MOCK_DATE = '2025-06-15';
const MOCK_RANGE_START = '2025-06-01';
const MOCK_RANGE_END = '2025-06-30';

function lastNameSegment(name: string | string[] | undefined | null): string {
  if (name === undefined || name === null) return 'field';
  if (Array.isArray(name)) return String(name[name.length - 1] ?? 'field');
  const parts = String(name).split('.');
  return parts[parts.length - 1] ?? 'field';
}

/** 各表单项的 mock 初始值（均有明确取值，便于预览/联调） */
function mockValueForField(component: FormComponent): unknown {
  const { type, props, label } = component;
  const key = lastNameSegment(component.name);

  switch (type) {
    case ComponentType.PRO_FORM_TEXT:
      return `Mock·${label || key}`;
    case ComponentType.PRO_FORM_TEXTAREA:
      return `Mock 多行文本\n${label || key}\n（示例内容）`;
    case ComponentType.PRO_FORM_SELECT: {
      const p = props as ProFormSelectProps;
      const opts = p.options;
      const configured = p.initialValue;
      if (configured !== undefined && opts?.some((o) => o.value === configured)) {
        return configured;
      }
      if (opts?.length) return opts[0]!.value;
      return `mock_select_${key}`;
    }
    case ComponentType.PRO_FORM_RADIO: {
      const p = props as ProFormRadioProps;
      const opts = p.options;
      const configured = p.initialValue;
      if (configured !== undefined && opts?.some((o) => o.value === configured)) {
        return configured;
      }
      if (opts?.length) return opts[0]!.value;
      return `mock_radio_${key}`;
    }
    case ComponentType.PRO_FORM_CHECKBOX: {
      const opts = (props as ProFormCheckboxProps).options;
      if (opts?.length) return [opts[0]!.value];
      return [`mock_checkbox_${key}`];
    }
    case ComponentType.PRO_FORM_DATE: {
      const p = props as ProFormDateProps;
      let d: Dayjs = dayjs(MOCK_DATE);
      if (p.showTime === true) {
        d = d.hour(10).minute(30).second(0);
      }
      return d;
    }
    case ComponentType.PRO_FORM_DATE_RANGE: {
      const p = props as ProFormDateRangeProps;
      let start: Dayjs = dayjs(MOCK_RANGE_START);
      let end: Dayjs = dayjs(MOCK_RANGE_END);
      if (p.showTime === true) {
        start = start.hour(9).minute(0).second(0);
        end = end.hour(18).minute(0).second(0);
      }
      return [start, end];
    }
    case ComponentType.PRO_FORM_DIGIT: {
      const p = props as ProFormDigitProps;
      if (p.min !== null) return p.min;
      if (p.max !== null) return p.max;
      return 99;
    }
    case ComponentType.PRO_FORM_SWITCH: {
      const p = props as ProFormSwitchProps;
      if (p.initialValue !== undefined) return p.initialValue;
      return true;
    }
    default:
      return `mock_${key}`;
  }
}

function isProFormField(type: ComponentType): boolean {
  return (
    type === ComponentType.PRO_FORM_TEXT ||
    type === ComponentType.PRO_FORM_TEXTAREA ||
    type === ComponentType.PRO_FORM_SELECT ||
    type === ComponentType.PRO_FORM_RADIO ||
    type === ComponentType.PRO_FORM_CHECKBOX ||
    type === ComponentType.PRO_FORM_DATE ||
    type === ComponentType.PRO_FORM_DATE_RANGE ||
    type === ComponentType.PRO_FORM_DIGIT ||
    type === ComponentType.PRO_FORM_SWITCH
  );
}

/** 将 name 转为路径：点分隔字符串拆成多段，与 FormComponent 注释一致 */
export function formFieldNameToPath(name: string | string[] | undefined | null): string[] {
  if (name === undefined || name === null) return [];
  if (Array.isArray(name)) {
    const parts = name.map(String).filter((s) => s.length > 0);
    return parts.length > 0 ? parts : [];
  }
  const s = String(name).trim();
  if (s.length === 0) return [];
  return s.includes('.') ? s.split('.') : [s];
}

function setByPath(target: Record<string, unknown>, path: string[], value: unknown): void {
  if (path.length === 0) return;
  let cur: Record<string, unknown> = target;
  for (let i = 0; i < path.length - 1; i++) {
    const k = path[i];
    const next = cur[k];
    if (next === undefined || typeof next !== 'object' || next === null || Array.isArray(next)) {
      cur[k] = {};
    }
    cur = cur[k] as Record<string, unknown>;
  }
  cur[path[path.length - 1]] = value;
}

function collectInitialValues(components: FormComponent[], bucket: Record<string, unknown>): void {
  for (const component of components) {
    const { type, children } = component;

    if (CONTAINER_OR_DISPLAY_TYPES.has(type)) {
      if (children?.length) collectInitialValues(children, bucket);
      continue;
    }

    if (type === ComponentType.PRO_FORM_LIST) {
      const path = formFieldNameToPath(component.name);
      if (path.length === 0) continue;

      const p = component.props as ProFormListProps;
      const rowCount = Math.max(p.min ?? 1, 1);
      const rows: Record<string, unknown>[] = [];
      for (let i = 0; i < rowCount; i++) {
        const row: Record<string, unknown> = {};
        if (children?.length) collectInitialValues(children, row);
        rows.push(row);
      }
      setByPath(bucket, path, rows);
      continue;
    }

    if (isProFormField(type)) {
      const path = formFieldNameToPath(component.name);
      if (path.length === 0) continue;
      setByPath(bucket, path, mockValueForField(component));
    }
  }
}

/**
 * 根据 `formConfig` 生成 mock 用 `initialValues`（每项均有明确取值）。
 * 覆盖 Pro 表单项与 list/flex/group 嵌套；不含 button、divider、text。
 */
export function mockFormValues(formConfig: FormConfig): Record<string, unknown> {
  const initialValues: Record<string, unknown> = {};
  collectInitialValues(formConfig.components, initialValues);
  return initialValues;
}
