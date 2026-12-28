// Modifié pour Brodeline (décembre 2026), voir NOTICE.
/**
 * WorkflowStepper Component
 *
 * Displays the 8-step embroidery workflow with progress tracking and contextual guidance
 */

import { useState, useRef } from "react";
import { useClickOutside } from "@/hooks";
import { useShallow } from "zustand/react/shallow";
import {
  useMachineStore,
  usePatternUploaded,
} from "../../stores/useMachineStore";
import { usePatternStore } from "../../stores/usePatternStore";
import { WORKFLOW_STEPS } from "../../constants/workflowSteps";
import { getCurrentStep } from "../../utils/workflowStepCalculation";
import { StepCircle } from "./StepCircle";
import { StepLabel } from "./StepLabel";
import { StepPopover } from "./StepPopover";

export function WorkflowStepper() {
  // Machine store
  const { machineStatus, isConnected } = useMachineStore(
    useShallow((state) => ({
      machineStatus: state.machineStatus,
      isConnected: state.isConnected,
    })),
  );

  // Pattern store
  const { pesData } = usePatternStore(
    useShallow((state) => ({
      pesData: state.pesData,
    })),
  );

  // Derived state: pattern is uploaded if machine has pattern info
  const patternUploaded = usePatternUploaded();
  const hasPattern = pesData !== null;
  const currentStep = getCurrentStep(
    machineStatus,
    isConnected,
    hasPattern,
    patternUploaded,
  );
  const [showPopover, setShowPopover] = useState(false);
  const [popoverStep, setPopoverStep] = useState<number | null>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});

  // Close popover when clicking outside (exclude step circles)
  useClickOutside<HTMLDivElement>(popoverRef, () => setShowPopover(false), {
    enabled: showPopover,
    excludeRefs: [stepRefs],
  });

  const handleStepClick = (stepId: number) => {
    // Only allow clicking on current step or earlier completed steps
    if (stepId <= currentStep) {
      if (showPopover && popoverStep === stepId) {
        setShowPopover(false);
        setPopoverStep(null);
      } else {
        setPopoverStep(stepId);
        setShowPopover(true);
      }
    }
  };

  return (
    <nav
      className="relative bg-card border rounded-2xl shadow-sm p-4 lg:h-full"
      aria-label="Avancement des étapes"
    >
      <p
        className="text-xs text-muted-foreground mb-4"
        role="progressbar"
        aria-valuenow={currentStep}
        aria-valuemin={1}
        aria-valuemax={WORKFLOW_STEPS.length}
      >
        Étape {currentStep} sur {WORKFLOW_STEPS.length}
      </p>

      <ol>
        {WORKFLOW_STEPS.map((step, index) => {
          const isComplete = step.id < currentStep;
          const isCurrent = step.id === currentStep;

          return (
            <li
              key={step.id}
              className="relative flex items-center gap-3 pb-6 last:pb-0"
              aria-current={isCurrent ? "step" : undefined}
            >
              {/* Fil cousu entre deux etapes */}
              {index < WORKFLOW_STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className={`absolute left-[15px] top-9 bottom-1 border-l-2 border-dashed ${
                    isComplete
                      ? "border-primary-500"
                      : "border-gray-300 dark:border-gray-600"
                  }`}
                />
              )}
              <StepCircle
                ref={(el: HTMLDivElement | null) => {
                  stepRefs.current[step.id] = el;
                }}
                stepId={step.id}
                label={step.label}
                isComplete={isComplete}
                isCurrent={isCurrent}
                isUpcoming={step.id > currentStep}
                showPopover={showPopover && popoverStep === step.id}
                onClick={() => handleStepClick(step.id)}
              />
              <StepLabel
                label={step.label}
                isCurrent={isCurrent}
                isComplete={isComplete}
              />
            </li>
          );
        })}
      </ol>

      {showPopover && popoverStep !== null && (
        <StepPopover
          ref={popoverRef}
          stepId={popoverStep}
          machineStatus={machineStatus}
        />
      )}
    </nav>
  );
}
