// Modifié pour Brodeline (décembre 2026), voir NOTICE.
/**
 * ProgressStats Component
 *
 * Displays three stat cards: stitches (current/total), time (elapsed/total), and speed
 */

interface ProgressStatsProps {
  currentStitch: number;
  totalStitches: number;
  elapsedMinutes: number;
  totalMinutes: number;
  speed: number;
}

export function ProgressStats({
  currentStitch,
  totalStitches,
  elapsedMinutes,
  totalMinutes,
  speed,
}: ProgressStatsProps) {
  return (
    <div className="grid grid-cols-3 gap-2 text-xs mb-3">
      <div className="bg-gray-200 dark:bg-gray-700/50 p-2 rounded">
        <span className="text-gray-600 dark:text-gray-400 block">Points</span>
        <span className="font-semibold text-gray-900 dark:text-gray-100">
          {currentStitch.toLocaleString("fr-FR")} /{" "}
          {totalStitches.toLocaleString("fr-FR")}
        </span>
      </div>
      <div className="bg-gray-200 dark:bg-gray-700/50 p-2 rounded">
        <span className="text-gray-600 dark:text-gray-400 block">Temps</span>
        <span className="font-semibold text-gray-900 dark:text-gray-100">
          {elapsedMinutes} / {totalMinutes} min
        </span>
      </div>
      <div className="bg-gray-200 dark:bg-gray-700/50 p-2 rounded">
        <span className="text-gray-600 dark:text-gray-400 block">Vitesse</span>
        <span className="font-semibold text-gray-900 dark:text-gray-100">
          {speed} pts/min
        </span>
      </div>
    </div>
  );
}
