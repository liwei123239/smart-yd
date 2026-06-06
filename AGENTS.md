# 项目开发约束

## 技术栈
- React + TypeScript
- Vite
- Tailwind CSS
- Ant Design / shadcn/ui，如项目实际使用请以现有代码为准

## 代码规范
- 优先复用 src/components 下已有组件
- 页面放到 src/pages
- 业务组件放到 src/features 或 src/components/business
- 样式优先使用 Tailwind，不要写大量内联样式
- 所有新增代码需要通过 npm run lint
- 不要随意修改全局样式，除非确有必要

## 设计稿还原要求
- 优先还原布局、间距、字体层级、颜色、圆角、阴影
- 图标优先使用项目已有图标库
- 如果 Stitch 中有 Design DNA、tokens、组件结构，必须优先使用