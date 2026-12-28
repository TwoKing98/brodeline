// Modifié pour Brodeline (décembre 2026), voir NOTICE.
/**
 * StepLabel Component
 *
 * Renders the text label below each step circle
 */

export interface StepLabelProps {
  label: string;
  isCurrent: boolean;
  isComplete: boolean;
}

export function StepLabel({ label, isCurrent, isComplete }: StepLabelProps) {
  return (
    <span
      className={`text-sm leading-tight ${
        isCurrent
          ? "font-semibold text-primary-800 dark:text-primary-200"
          : isComplete
            ? "text-foreground"
            : "text-gray-500 dark:text-gray-400"
      }`}
    >
      {label}
    </span>
  );
}
