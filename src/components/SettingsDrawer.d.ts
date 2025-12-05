import { ModelSettings } from "../types/chat";
interface SettingsDrawerProps {
    open: boolean;
    settings: ModelSettings;
    onClose: () => void;
    onChange: (settings: Partial<ModelSettings>) => void;
}
declare const SettingsDrawer: ({ open, settings, onClose, onChange }: SettingsDrawerProps) => import("react/jsx-runtime").JSX.Element | null;
export default SettingsDrawer;
