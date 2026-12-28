// Modifié pour Brodeline (décembre 2026), voir NOTICE.
/**
 * StepPopover Component
 *
 * Renders the guidance popover with dynamic content based on step and machine status
 */

import { forwardRef } from "react";
import { MachineStatus } from "../../types/machine";
import { getGuideContent } from "../../utils/workflowGuideContent";
import {
  InfoCard,
  InfoCardTitle,
  InfoCardDescription,
  InfoCardList,
  InfoCardListItem,
} from "../InfoCard";

export interface StepPopoverProps {
  stepId: number;
  machineStatus: MachineStatus;
}

export const StepPopover = forwardRef<HTMLDivElement, StepPopoverProps>(
  ({ stepId, machineStatus }, ref) => {
    const content = getGuideContent(stepId, machineStatus);
    if (!content) return null;

    // Map content type to InfoCard variant
    const variantMap = {
      info: "info",
      success: "success",
      warning: "warning",
      error: "error",
      progress: "info",
    } as const;

    const variant = variantMap[content.type];

    return (
      <div
        ref={ref}
        className="absolute top-0 left-full ml-4 w-[460px] z-50 animate-fadeIn"
        role="dialog"
        aria-label="Aide de l’étape"
      >
        <InfoCard variant={variant} className="shadow-xl">
          <InfoCardTitle variant={variant}>{content.title}</InfoCardTitle>
          <InfoCardDescription variant={variant}>
            {content.description}
          </InfoCardDescription>
          {content.items && content.items.length > 0 && (
            <InfoCardList variant={variant}>
              {content.items.map((item, index) => {
                // Parse **text** markdown syntax into React elements safely
                const parts = item.split(/(\*\*.*?\*\*)/);
                return (
                  <InfoCardListItem key={index}>
                    {parts.map((part, i) => {
                      if (part.startsWith("**") && part.endsWith("**")) {
                        return <strong key={i}>{part.slice(2, -2)}</strong>;
                      }
                      return part;
                    })}
                  </InfoCardListItem>
                );
              })}
            </InfoCardList>
          )}
        </InfoCard>
      </div>
    );
  },
);

StepPopover.displayName = "StepPopover";
