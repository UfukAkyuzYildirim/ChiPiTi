import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const models = [
    { label: "GPT-4.1 Mini", value: "gpt-4.1-mini" },
    { label: "GPT-4o", value: "gpt-4o" },
    { label: "o1-preview", value: "o1-preview" }
];
const SettingsDrawer = ({ open, settings, onClose, onChange }) => {
    if (!open)
        return null;
    const updateNumber = (key) => (event) => {
        onChange({ [key]: Number(event.target.value) });
    };
    return (_jsxs("div", { className: "drawer", children: [_jsx("div", { className: "drawer__backdrop", onClick: onClose }), _jsxs("section", { className: "drawer__panel", children: [_jsxs("header", { children: [_jsx("h2", { children: "Chat CiPiTi ayarlar\u0131" }), _jsx("button", { type: "button", onClick: onClose, children: "Kapat" })] }), _jsxs("div", { className: "drawer__content", children: [_jsxs("label", { children: ["Model", _jsx("select", { value: settings.model, onChange: (event) => onChange({ model: event.target.value }), children: models.map((model) => (_jsx("option", { value: model.value, children: model.label }, model.value))) })] }), _jsxs("label", { children: ["Temperature", _jsx("input", { type: "range", min: 0, max: 1, step: 0.05, value: settings.temperature, onChange: updateNumber("temperature") }), _jsx("span", { children: settings.temperature })] }), _jsxs("label", { children: ["Max tokens", _jsx("input", { type: "number", min: 256, max: 4096, value: settings.maxTokens, onChange: updateNumber("maxTokens") })] }), _jsxs("label", { children: ["Yan\u0131t format\u0131", _jsxs("select", { value: settings.responseFormat, onChange: (event) => onChange({ responseFormat: event.target.value }), children: [_jsx("option", { value: "text", children: "Metin" }), _jsx("option", { value: "json", children: "JSON" })] })] })] })] })] }));
};
export default SettingsDrawer;
