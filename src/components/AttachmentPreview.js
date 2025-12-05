import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const AttachmentPreview = ({ attachment, onRemove }) => {
    return (_jsxs("div", { className: "attachment-preview", children: [_jsx("span", { children: attachment.name }), _jsxs("small", { children: [Math.round(attachment.size / 1024), " KB"] }), onRemove && (_jsx("button", { type: "button", onClick: () => onRemove(attachment.id), children: "\u00D7" }))] }));
};
export default AttachmentPreview;
