// Modifié pour Brodeline (décembre 2026), voir NOTICE.
/**
 * StepCircle Component
 *
 * Renders a circular step indicator with number or checkmark icon
 */

import { forwardRef } from "react";
import { CheckCircleIcon } from "@heroicons/react/24/solid";

export interface StepCircleProps {
  stepId: number;
  label: string;
  isComplete: boolean;
  isCurrent: boolean;
  isUpcoming: boolean;
  showPopover: boolean;
  onClick: () => void;
}

export const StepCircle = forwardRef<HTMLDivElement, StepCircleProps>(
  (
    { stepId, label, isComplete, isCurrent, isUpcoming, showPopover, onClick },
    ref,
  ) => {
    return (
      <div
        ref={ref}
        onClick={onClick}
        className={`
          w-8 h-8 shrink-0 rounded-full flex items-center justify-center font-semibold text-xs border-2 transition-colors duration-300
          ${isComplete || isCurrent ? "cursor-pointer" : "cursor-not-allowed"}
          ${isComplete ? "bg-primary-100 dark:bg-primary-900 border-primary-500 text-primary-700 dark:text-primary-200" : ""}
          ${isCurrent ? "bg-primary-700 border-primary-700 text-white" : ""}
          ${isUpcoming ? "bg-transparent border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400" : ""}
          ${showPopover ? "ring-4 ring-primary-300/50" : ""}
        `}
        aria-label={`${label} : ${isComplete ? "terminé" : isCurrent ? "en cours" : "à venir"}. Clique pour le détail.`}
        role="button"
        tabIndex={isComplete || isCurrent ? 0 : -1}
      >
        {isComplete ? (
          <CheckCircleIcon className="w-5 h-5" aria-hidden="true" />
        ) : (
          stepId
        )}
      </div>
    );
  },
);

StepCircle.displayName = "StepCircle";
