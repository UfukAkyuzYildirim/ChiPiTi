interface TopBarProps {
  onToggleSidebar: () => void;
  title?: string;
  subtitle?: string;
}

const TopBar = ({ onToggleSidebar, title, subtitle }: TopBarProps) => (
  <header className="topbar">
    <button type="button" className="ghost" onClick={onToggleSidebar}>
      ☰
    </button>
    <div>
      <strong>{title ?? "Chat CiPiTi"}</strong>
      <p>{subtitle ?? "Türk işi üretkenlik paneli"}</p>
    </div>
    <div className="topbar__badges">
      <span>Workspace</span>
      <span>v0.1</span>
    </div>
  </header>
);

export default TopBar;
