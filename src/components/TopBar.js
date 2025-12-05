import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const TopBar = ({ onToggleSidebar, title, subtitle }) => (_jsxs("header", { className: "topbar", children: [_jsx("button", { type: "button", className: "ghost", onClick: onToggleSidebar, children: "\u2630" }), _jsxs("div", { children: [_jsx("strong", { children: title ?? "Chat CiPiTi" }), _jsx("p", { children: subtitle ?? "Türk işi üretkenlik paneli" })] }), _jsxs("div", { className: "topbar__badges", children: [_jsx("span", { children: "Workspace" }), _jsx("span", { children: "v0.1" })] })] }));
export default TopBar;
