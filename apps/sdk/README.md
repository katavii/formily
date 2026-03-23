# @ykd/formily

基于 **React 18**、**Ant Design 5** 与 **Ant Design Pro Components** 的低代码表单配置组件库：提供可视化搭建器与根据 JSON 配置渲染的 ProForm。

## 功能概览

| 能力               | 说明                                                                                  |
| ------------------ | ------------------------------------------------------------------------------------- |
| **可视化搭建**     | `FormilyBuilder`：左侧组件库、中间画布拖拽排序、右侧属性配置，支持预览与导出配置 JSON |
| **运行时渲染**     | `FormilyRender`：将 `FormConfig` 渲染为 `ProForm`，支持提交回调与禁用态               |
| **统一主题与语言** | `FormilyProvider`：内置中文语言包、设计 Token、全局样式，与搭建器/渲染器视觉一致      |

支持的字段与区块类型包括：文本、多行文本、下拉、单选、多选、日期、日期范围、数字、开关、分组、动态列表，以及按钮、分割线、文本、Flex 布局等展示与布局组件（详见源码 `src/types` 中的 `ComponentType`）。

## 环境要求

- Node.js 建议 18+
- **peerDependencies**：`react >= 18`、`react-dom >= 18`

安装后请确保宿主应用已安装并版本兼容的 **antd 5**、**@ant-design/pro-components**（本包 `dependencies` 中已声明，通常随包安装；若使用 pnpm 严格模式，请按 monorepo 或锁文件检查是否需显式安装）。

## 安装

```bash
pnpm add @ykd/formily
# 或
npm install @ykd/formily
```

## 快速开始

用 `FormilyProvider` 包裹应用（或页面），再挂载搭建器或渲染器：

```tsx
import React from 'react';

import { FormilyBuilder, FormilyProvider, FormilyRender } from '@ykd/formily';

// 仅搭建器（示例与仓库内 apps/example 一致）
const BuilderPage = () => (
  <FormilyProvider>
    <FormilyBuilder />
  </FormilyProvider>
);

// 根据保存下来的配置渲染表单
const RuntimePage = ({ formConfig }) => (
  <FormilyProvider>
    <FormilyRender
      formConfig={formConfig}
      onFinish={(values) => {
        console.log('提交', values);
      }}
    />
  </FormilyProvider>
);
```

搭建器中点击「保存」会将当前 `FormConfig` 序列化并复制到剪贴板，便于持久化到后端或本地文件；运行时将该 JSON 反序列化后传给 `FormilyRender` 即可。

## API

### `FormilyProvider`

- **作用**：`ConfigProvider`（中文、`antd` 主题 Token）、Emotion 全局样式、`antd` reset。
- **子节点**：任意 React 节点；建议所有使用本 SDK 组件的树都放在其内部。

### `FormilyBuilder`

- **作用**：完整低代码编辑界面（含 `react-dnd` 的 `DndProvider`）。
- **状态**：内部使用 Zustand 维护表单配置；多实例页面需注意是否共享同一 store（当前实现为模块级 store，同一页面多个 Builder 会共享状态，一般单页一个搭建器即可）。

### `FormilyRender`

根据 `FormConfig` 渲染 `ProForm`。

| 属性         | 类型               | 说明                         |
| ------------ | ------------------ | ---------------------------- |
| `formConfig` | `FormConfig`       | 必填，表单 schema            |
| `onFinish?`  | `(values) => void` | 提交成功回调，参数为表单值   |
| `disabled?`  | `boolean`          | 是否禁用表单项，默认 `false` |

提交/重置按钮文案固定为「提交」「重置」（见 `ProFormRenderer` 实现）。

## `FormConfig` 结构说明

与类型定义一致时的核心字段如下（字段名以实际 JSON 为准）：

```ts
interface FormConfig {
  title: string;
  description?: string;
  components: FormComponent[];
  layout: 'horizontal' | 'vertical';
  labelAlign: 'left' | 'right';
  size: 'small' | 'middle' | 'large';
  labelCol?: number;
  wrapperCol?: number;
}
```

每个 `FormComponent` 包含 `id`、`type`（如 `proFormText`、`proFormSelect` 等）、`label`、`name`（字符串或字符串数组，支持点路径语义）、`props`、可选 `rules` / `style` / `children`（容器嵌套）。

完整 TypeScript 类型见包内源码 `src/types/index.ts`（当前 npm 入口仅导出上述三个组件；若需要在业务中引用类型，可自行复制类型定义或在本仓库中为包增加 `export type` 后再发版）。

## 本地开发与构建

在 monorepo 根目录安装依赖后：

```bash
cd apps/sdk
pnpm run build-lib
```

产物输出在 `dist/`：`index.js`（ESM）、`index.cjs`（CJS）及 `index.d.ts`。

仓库内示例应用：`apps/example`，通过 workspace 依赖 `@ykd/formily` 引用本地包。

## 发布

```bash
cd apps/sdk
pnpm run release
```

（使用 `release-it`，具体版本与 registry 以 `package.json` / `publishConfig` 为准。）
