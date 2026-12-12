# Branch 1: Design System, Theming & Common UI (eature/design-system-ui)

**Role:** React UI & Design System (Student 1)

## Files in This Branch

| File | Description |
|---|---|
| index.html | Root HTML entry loading **Geist** & **Geist Mono** fonts and #root / #modal-root mount points for React Portals. |
| package.json & package-lock.json | Project dependencies (eact, eact-dom, eact-router-dom, xios, @phosphor-icons/react, json-server). |
| ite.config.js & .gitignore | Vite bundler configuration and Git ignore rules. |
| public/favicon.svg | Branded Campus Flow SVG favicon. |
| src/index.css | Complete Light & Dark mode CSS design system (Notion/Todoist/Trello/MyStudyLife inspired), responsive mobile drawer, Kanban board, Auth cards, Toasts, and Skeleton styles. |
| src/context/ThemeContext.jsx | React Context managing Light/Dark theme state (cf-theme in localStorage) and data-theme attribute. |
| src/context/ToastContext.jsx | Global toast notification provider (useToast) with auto-dismiss and Phosphor status icons. |
| src/components/common/Button.jsx | Reusable button component supporting primary, secondary, outline, danger, and ghost variants. |
| src/components/common/Input.jsx | Reusable form input with label, inline error display, and useRef auto-focus support. |
| src/components/common/Modal.jsx | Accessible modal rendered via ReactDOM.createPortal into #modal-root with Escape key support. |
| src/components/common/ConfirmDialog.jsx | Portal-based destructive action confirmation dialog with useRef auto-focus on Cancel. |
| src/components/common/EmptyState.jsx | Composed empty-state UI with Phosphor icon, title, hint, and optional action. |
| src/components/common/Loader.jsx | Loading indicator supporting both spinner and skeleton variants. |
