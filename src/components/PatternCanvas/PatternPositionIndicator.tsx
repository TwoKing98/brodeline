// Modifié pour Brodeline (décembre 2026), voir NOTICE.
/**
 * PatternPositionIndicator Component
 *
 * Displays the current pattern position and rotation
 * Shows locked state when pattern is uploaded or being uploaded
 */

import { LockClosedIcon } from "@heroicons/react/24/solid";

interface PatternPositionIndicatorProps {
  offset: { x: number; y: number };
  rotation?: number;
  isLocked: boolean;
  isUploading: boolean;
}

export function PatternPositionIndicator({
  offset,
  rotation = 0,
  isLocked,
  isUploading,
}: PatternPositionIndicatorProps) {
  const locked = isUploading || isLocked;
  const help = isUploading
    ? "Envoi du motif…"
    : isLocked
      ? "Motif verrouillé • Glisse le fond pour te déplacer"
      : "Glisse le motif pour le placer • Glisse le fond pour te déplacer";

  return (
    <div
      className={`absolute bottom-2.5 left-2.5 flex items-center gap-3 px-3 py-2 rounded-lg shadow-lg z-[11] text-xs border ${
        locked
          ? "bg-amber-50 dark:bg-amber-950 border-amber-300 dark:border-amber-600"
          : "bg-white dark:bg-gray-800 border-transparent"
      }`}
      title={help}
    >
      <span className="font-semibold text-primary-700 dark:text-primary-300">
        X : {(offset.x / 10).toFixed(1)} mm, Y : {(offset.y / 10).toFixed(1)} mm
        {!locked && rotation !== 0 && ` • Rotation : ${rotation.toFixed(1)}°`}
      </span>
      {locked ? (
        <span className="flex items-center gap-1 font-semibold text-amber-700 dark:text-amber-300">
          <LockClosedIcon className="w-3.5 h-3.5" />
          {isUploading ? "Envoi" : "Verrouillé"}
        </span>
      ) : (
        <span className="text-gray-600 dark:text-gray-400">
          Glisse le motif pour le placer
        </span>
      )}
    </div>
  );
}
