import { useTheme } from '../context/ThemeContext';

export default function DarkModeToggle() {
  const { dark, toggle } = useTheme();

  return (
    <button
      className={`theme-toggle ${dark ? 'dark' : ''}`}
      onClick={toggle}
      aria-label="Toggle dark mode"
    >
      <div className="knob" />
    </button>
  );
}