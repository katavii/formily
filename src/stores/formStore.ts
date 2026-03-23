import { v4 as uuidv4 } from 'uuid';
import { create } from 'zustand';

import { ComponentType, type FormComponent, type FormConfig, type InsertPosition } from '@/types';

import {
  COMPONENT_DEFAULT_LABELS,
  COMPONENT_DEFAULT_PROPS,
  DEFAULT_FORM_CONFIG,
} from './constants';

interface FormState {
  // 表单配置
  formConfig: FormConfig;
  // 当前选中的组件
  selectedComponent: FormComponent | null;
  // 拖拽状态
  isDragging: boolean;
  // 拖拽插入位置
  insertPosition: InsertPosition | null;

  // Actions
  setFormConfig: (config: Partial<FormConfig>) => void;
  addComponent: (type: ComponentType, position?: number, parentId?: string) => void;
  updateComponent: (id: string, updates: Partial<FormComponent>) => void;
  removeComponent: (id: string) => void;
  selectComponent: (component: FormComponent | null) => void;
  moveComponent: (fromIndex: number, toIndex: number) => void;
  setDragging: (isDragging: boolean) => void;
  setInsertPosition: (position: InsertPosition | null) => void;
  clearForm: () => void;
}

export const useFormStore = create<FormState>((set) => ({
  formConfig: DEFAULT_FORM_CONFIG,
  selectedComponent: null,
  isDragging: false,
  insertPosition: null,

  setFormConfig: (config) =>
    set((state) => ({
      formConfig: { ...state.formConfig, ...config },
    })),

  addComponent: (type, position, parentId) => {
    const newComponent: FormComponent = {
      id: uuidv4(),
      type,
      label: COMPONENT_DEFAULT_LABELS[type] || '组件',
      name: `field_${Date.now()}`,
      props: COMPONENT_DEFAULT_PROPS[type] || {},
      ...((type === ComponentType.FLEX_CONTAINER ||
        type === ComponentType.PRO_FORM_GROUP ||
        type === ComponentType.PRO_FORM_LIST) && { children: [] }),
    };

    set((state) => {
      if (parentId) {
        // 添加到容器组件中，支持指定插入位置
        const findComponentById = (comps: FormComponent[], id: string): FormComponent | null => {
          for (const c of comps) {
            if (c.id === id) return c;
            if (c.children) {
              const found = findComponentById(c.children, id);
              if (found) return found;
            }
          }
          return null;
        };
        const parent = findComponentById(state.formConfig.components, parentId);
        const insertIdx = position !== undefined ? position : (parent?.children?.length ?? 0);
        const addToParent = (components: FormComponent[]): FormComponent[] => {
          return components.map((comp) => {
            if (comp.id === parentId && comp.children) {
              const children = [...comp.children];
              children.splice(insertIdx, 0, newComponent);
              return { ...comp, children };
            } else if (comp.children) {
              return {
                ...comp,
                children: addToParent(comp.children),
              };
            }
            return comp;
          });
        };

        return {
          formConfig: {
            ...state.formConfig,
            components: addToParent(state.formConfig.components),
          },
          selectedComponent: newComponent,
        };
      } else {
        // 添加到根级别
        const components = [...state.formConfig.components];
        if (position !== undefined) {
          components.splice(position, 0, newComponent);
        } else {
          components.push(newComponent);
        }

        return {
          formConfig: {
            ...state.formConfig,
            components,
          },
          selectedComponent: newComponent,
        };
      }
    });
  },

  updateComponent: (id, updates) =>
    set((state) => {
      const updateNested = (components: FormComponent[]): FormComponent[] => {
        return components.map((comp) => {
          if (comp.id === id) {
            return { ...comp, ...updates };
          } else if (comp.children) {
            return {
              ...comp,
              children: updateNested(comp.children),
            };
          }
          return comp;
        });
      };

      return {
        formConfig: {
          ...state.formConfig,
          components: updateNested(state.formConfig.components),
        },
        selectedComponent:
          state.selectedComponent?.id === id
            ? { ...state.selectedComponent, ...updates }
            : state.selectedComponent,
      };
    }),

  removeComponent: (id) =>
    set((state) => {
      const removeNested = (components: FormComponent[]): FormComponent[] => {
        return components
          .filter((comp) => comp.id !== id)
          .map((comp) => {
            if (comp.children) {
              return {
                ...comp,
                children: removeNested(comp.children),
              };
            }
            return comp;
          });
      };

      return {
        formConfig: {
          ...state.formConfig,
          components: removeNested(state.formConfig.components),
        },
        selectedComponent: state.selectedComponent?.id === id ? null : state.selectedComponent,
      };
    }),

  selectComponent: (component) => set({ selectedComponent: component }),

  moveComponent: (fromIndex, toIndex) =>
    set((state) => {
      const components = [...state.formConfig.components];
      const [movedComponent] = components.splice(fromIndex, 1);
      components.splice(toIndex, 0, movedComponent);

      return {
        formConfig: {
          ...state.formConfig,
          components,
        },
      };
    }),

  setDragging: (isDragging) => set({ isDragging }),

  setInsertPosition: (insertPosition) => set({ insertPosition }),

  clearForm: () =>
    set({
      formConfig: DEFAULT_FORM_CONFIG,
      selectedComponent: null,
      isDragging: false,
      insertPosition: null,
    }),
}));
