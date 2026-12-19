# Branch 1: Design System, Theming & Common UI (`feature/design-system-ui`)

**Role:** React UI & Design System (Student 1)

## Files in This Branch

| File | Description |
|---|---|
| `index.html` | Root HTML entry loading **Geist** & **Geist Mono** fonts and `#root` / `#modal-root` mount points for React Portals. |
| `package.json` & `package-lock.json` | Project dependencies (`react`, `react-dom`, `react-router-dom`, `axios`, `@phosphor-icons/react`, `json-server`). |
| `vite.config.js` & `.gitignore` | Vite bundler configuration and Git ignore rules. |
| `public/favicon.svg` | Branded Campus Flow SVG favicon. |
| `src/index.css` | Complete **Modern Purple Gradient** design system for both Dark Mode (`#0B0B0F` / `#1A102D` / `#2D1B5E` / `#6A0DAD` / `#A855F7` / `#C084FC` / `#FBBF24` / `#22D3EE`) and Soft Purple Light Mode, status-tinted TaskCards (`--todo`, `--inprogress`, `--completed`), custom `.cf-select` dropdowns, redesigned Profile & Settings layouts, responsive mobile drawer, Kanban board, Toasts, and Skeleton styles. |
| `src/context/ThemeContext.jsx` | React Context managing Light/Dark theme state (`cf-theme` in `localStorage`) and `data-theme` attribute. |
| `src/context/ToastContext.jsx` | Global toast notification provider (`useToast`) with auto-dismiss and Phosphor status icons. |
| `src/components/common/Button.jsx` | Reusable button component supporting `primary`, `secondary`, `outline`, `danger`, and `ghost` variants. |
| `src/components/common/Input.jsx` | Reusable form input with label, inline error display, and `useRef` auto-focus support. |
| `src/components/common/Modal.jsx` | Accessible modal rendered via `ReactDOM.createPortal` into `#modal-root` with Escape key support. |
| `src/components/common/ConfirmDialog.jsx` | Portal-based destructive action confirmation dialog with `useRef` auto-focus on Cancel. |
| `src/components/common/EmptyState.jsx` | Composed empty-state UI with Phosphor icon, title, hint, and optional action. |
| `src/components/common/Loader.jsx` | Loading indicator supporting both `spinner` and `skeleton` variants. |
| `src/components/common/Select.jsx` | Custom themed accessible dropdown select replacing native `<select>` elements across the app, with smooth animations, checkmark indicator, and keyboard navigation. |
