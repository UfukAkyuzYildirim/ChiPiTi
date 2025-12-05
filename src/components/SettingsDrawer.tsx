import { ChangeEvent } from "react";
import { ModelSettings } from "../types/chat";

interface SettingsDrawerProps {
  open: boolean;
  settings: ModelSettings;
  onClose: () => void;
  onChange: (settings: Partial<ModelSettings>) => void;
}

const models = [
  { label: "GPT-4.1 Mini", value: "gpt-4.1-mini" },
  { label: "GPT-4o", value: "gpt-4o" },
  { label: "o1-preview", value: "o1-preview" }
];

const SettingsDrawer = ({ open, settings, onClose, onChange }: SettingsDrawerProps) => {
  if (!open) return null;

  const updateNumber = (key: keyof ModelSettings) => (event: ChangeEvent<HTMLInputElement>) => {
    onChange({ [key]: Number(event.target.value) } as Partial<ModelSettings>);
  };

  return (
    <div className="drawer">
      <div className="drawer__backdrop" onClick={onClose} />
      <section className="drawer__panel">
        <header>
          <h2>Chat CiPiTi ayarları</h2>
          <button type="button" onClick={onClose}>
            Kapat
          </button>
        </header>
        <div className="drawer__content">
          <label>
            Model
            <select
              value={settings.model}
              onChange={(event) => onChange({ model: event.target.value })}
            >
              {models.map((model) => (
                <option key={model.value} value={model.value}>
                  {model.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            Temperature
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={settings.temperature}
              onChange={updateNumber("temperature")}
            />
            <span>{settings.temperature}</span>
          </label>
          <label>
            Max tokens
            <input
              type="number"
              min={256}
              max={4096}
              value={settings.maxTokens}
              onChange={updateNumber("maxTokens")}
            />
          </label>
          <label>
            Yanıt formatı
            <select
              value={settings.responseFormat}
              onChange={(event) => onChange({ responseFormat: event.target.value as ModelSettings["responseFormat"] })}
            >
              <option value="text">Metin</option>
              <option value="json">JSON</option>
            </select>
          </label>
        </div>
      </section>
    </div>
  );
};

export default SettingsDrawer;
