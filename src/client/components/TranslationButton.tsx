import { Icon } from "./Icons.js";

interface TranslationButtonProps {
  language: string;
  disabled: boolean;
  busy: boolean;
  onClick(): void;
}

export function TranslationButton({ language, disabled, busy, onClick }: TranslationButtonProps) {
  const label = `Translate to ${language}`;
  return (
    <button
      className="meaning-control translation-button"
      type="button"
      disabled={disabled}
      aria-busy={busy}
      aria-label={label}
      title={label}
      onClick={onClick}
    ><Icon name="sparkles" /></button>
  );
}
