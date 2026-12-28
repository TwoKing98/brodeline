// Modifié pour Brodeline (décembre 2026), voir NOTICE.
/**
 * ThreadLegend Component
 *
 * Displays a legend of thread colors used in the embroidery pattern
 * Shows color swatches with brand, catalog number, and description metadata
 */

interface ThreadColor {
  hex: string;
  brand?: string | null;
  catalogNumber?: string | null;
  chart?: string | null;
  description?: string | null;
}

interface ThreadLegendProps {
  colors: ThreadColor[];
}

export function ThreadLegend({ colors }: ThreadLegendProps) {
  return (
    <div className="absolute top-2 sm:top-2.5 left-2 sm:left-2.5 bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm p-2 sm:p-2.5 rounded-lg shadow-lg z-10 max-w-[150px]">
      <h4 className="m-0 mb-1.5 sm:mb-2 text-xs font-semibold text-gray-900 dark:text-gray-100 border-b border-gray-300 dark:border-gray-600 pb-1 sm:pb-1.5">
        Couleurs
      </h4>
      {colors.map((color, idx) => {
        // Primary metadata: brand and catalog number
        const primaryMetadata = [
          color.brand,
          color.catalogNumber ? `#${color.catalogNumber}` : null,
        ]
          .filter(Boolean)
          .join(" ");

        // Secondary metadata: chart and description
        // Only show chart if it's different from catalogNumber
        const secondaryMetadata = [
          color.chart && color.chart !== color.catalogNumber
            ? color.chart
            : null,
          color.description,
        ]
          .filter(Boolean)
          .join(" ");

        const details = [primaryMetadata, secondaryMetadata]
          .filter(Boolean)
          .join(" • ");

        return (
          <div
            key={idx}
            className="flex items-center gap-2 mb-1.5 last:mb-0 text-xs"
            title={details || undefined}
          >
            <div
              className="w-4 h-4 rounded-full border border-gray-400 flex-shrink-0"
              style={{ backgroundColor: color.hex }}
            />
            <span className="truncate text-gray-900 dark:text-gray-100">
              {idx + 1}.{" "}
              {color.catalogNumber
                ? `#${color.catalogNumber} ${color.description ?? ""}`
                : color.hex}
            </span>
          </div>
        );
      })}
    </div>
  );
}
