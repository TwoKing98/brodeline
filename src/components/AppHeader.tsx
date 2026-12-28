// Modifié pour Brodeline (décembre 2026), voir NOTICE.
import { useShallow } from "zustand/react/shallow";
import { useMachineStore } from "../stores/useMachineStore";
import { useUIStore } from "../stores/useUIStore";
import { useErrorPopoverState } from "@/hooks";
import { ErrorPopoverContent } from "./ErrorPopover";
import {
  getStateVisualInfo,
  getStatusIndicatorState,
} from "../utils/machineStateHelpers";
import { hasError, getErrorDetails } from "../utils/errorCodeHelpers";
import {
  CheckCircleIcon,
  BoltIcon,
  PauseCircleIcon,
  ExclamationTriangleIcon,
  ArrowPathIcon,
  XMarkIcon,
} from "@heroicons/react/24/solid";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import StatusIndicator from "@/components/ui/status-indicator";
import { Popover, PopoverTrigger } from "@/components/ui/popover";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

export function AppHeader() {
  const {
    isConnected,
    machineInfo,
    machineStatus,
    machineStatusName,
    machineError,
    error: machineErrorMessage,
    isPairingError,
    isCommunicating: isPolling,
    disconnect,
  } = useMachineStore(
    useShallow((state) => ({
      isConnected: state.isConnected,
      machineInfo: state.machineInfo,
      machineStatus: state.machineStatus,
      machineStatusName: state.machineStatusName,
      machineError: state.machineError,
      error: state.error,
      isPairingError: state.isPairingError,
      isCommunicating: state.isCommunicating,
      disconnect: state.disconnect,
    })),
  );

  const { pyodideError } = useUIStore(
    useShallow((state) => ({
      pyodideError: state.pyodideError,
    })),
  );

  // Error popover state management
  const {
    isOpen: errorPopoverOpen,
    handleOpenChange: handlePopoverOpenChange,
  } = useErrorPopoverState({
    machineError,
    machineErrorMessage,
    pyodideError,
    hasError,
  });

  // Get state visual info for header status badge
  const stateVisual = getStateVisualInfo(machineStatus);
  const stateIcons = {
    ready: CheckCircleIcon,
    active: BoltIcon,
    waiting: PauseCircleIcon,
    complete: CheckCircleIcon,
    interrupted: PauseCircleIcon,
    error: ExclamationTriangleIcon,
  };
  const StatusIcon = stateIcons[stateVisual.iconName];

  // Get connection indicator state (idle when disconnected, state-dependent when connected)
  const connectionIndicatorState = isConnected
    ? getStatusIndicatorState(machineStatus)
    : "idle";

  return (
    <TooltipProvider>
      <header className="couture bg-primary-800 dark:bg-primary-950 px-4 lg:px-6 pt-3 pb-4 flex-shrink-0">
        <div>
          {/* Machine Connection Status - Responsive width column */}
          <div className="flex items-center gap-3 w-full">
            <StatusIndicator state={connectionIndicatorState} size="sm" />
            <div className="flex-1 min-w-0 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <h1 className="font-serif italic text-2xl font-semibold text-white leading-tight">
                  Brodeline
                </h1>
                {isConnected && machineInfo?.serialNumber && (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <span className="text-xs text-primary-200 cursor-help">
                        • {machineInfo.serialNumber}
                      </span>
                    </TooltipTrigger>
                    <TooltipContent className="max-w-xs">
                      <div className="text-sm space-y-1">
                        <p className="font-semibold">
                          N° de série : {machineInfo.serialNumber}
                        </p>
                        {machineInfo.macAddress && (
                          <p className="text-xs">
                            MAC : {machineInfo.macAddress}
                          </p>
                        )}
                        {machineInfo.totalCount !== undefined && (
                          <p className="text-xs">
                            Total de points :{" "}
                            {machineInfo.totalCount.toLocaleString("fr-FR")}
                          </p>
                        )}
                        {machineInfo.serviceCount !== undefined && (
                          <p className="text-xs">
                            Points depuis l’entretien :{" "}
                            {machineInfo.serviceCount.toLocaleString("fr-FR")}
                          </p>
                        )}
                      </div>
                    </TooltipContent>
                  </Tooltip>
                )}
                {isPolling && (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div>
                        <ArrowPathIcon className="w-3.5 h-3.5 text-primary-200 animate-spin" />
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="text-xs">
                        Actualisation automatique de l’état de la machine
                      </p>
                    </TooltipContent>
                  </Tooltip>
                )}
              </div>
              <div className="flex items-center gap-2 min-h-[32px]">
                {isConnected ? (
                  <>
                    <Button
                      onClick={disconnect}
                      size="sm"
                      variant="outline"
                      className="gap-1.5 bg-white/10 hover:bg-danger-600 text-primary-100 hover:text-white border-white/20 hover:border-danger-600 flex-shrink-0"
                      aria-label="Déconnecter la machine"
                    >
                      <XMarkIcon className="w-3 h-3" />
                      Déconnecter
                    </Button>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Badge
                          variant="outline"
                          className="gap-1.5 px-2.5 py-1.5 sm:py-1 text-sm font-semibold bg-white/20 text-white border-white/30 flex-shrink-0 cursor-help"
                        >
                          <StatusIcon className="w-3 h-3" />
                          {machineStatusName}
                        </Badge>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p className="text-xs">{stateVisual.description}</p>
                      </TooltipContent>
                    </Tooltip>
                  </>
                ) : (
                  <p className="text-xs text-primary-200">Non connectée</p>
                )}

                {/* Error indicator - always render to prevent layout shift */}
                <Popover
                  open={errorPopoverOpen}
                  onOpenChange={handlePopoverOpenChange}
                >
                  <PopoverTrigger asChild>
                    <button
                      className={cn(
                        "order-first inline-flex items-center rounded-full border border-transparent bg-destructive text-white px-2.5 py-1.5 text-xs font-semibold gap-1.5 cursor-pointer hover:bg-destructive/90 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-destructive focus-visible:ring-offset-2",
                        machineErrorMessage ||
                          pyodideError ||
                          hasError(machineError)
                          ? "animate-pulse hover:animate-none"
                          : "invisible pointer-events-none",
                      )}
                      aria-label="Voir le détail de l’erreur"
                    >
                      <ExclamationTriangleIcon className="w-3.5 h-3.5 flex-shrink-0" />
                      <span className="font-semibold">
                        {(() => {
                          if (pyodideError) return "Erreur Python";
                          if (isPairingError) return "Jumelage requis";

                          const errorMsg = machineErrorMessage || "";

                          // Categorize by error message content
                          if (
                            errorMsg.toLowerCase().includes("bluetooth") ||
                            errorMsg.toLowerCase().includes("connexion")
                          ) {
                            return "Erreur de connexion";
                          }
                          if (errorMsg.toLowerCase().includes("envoi")) {
                            return "Erreur d’envoi";
                          }
                          if (errorMsg.toLowerCase().includes("motif")) {
                            return "Erreur de motif";
                          }
                          if (machineError !== undefined) {
                            // Get short name from error details
                            const errorDetails = getErrorDetails(machineError);
                            return errorDetails?.shortName || "Erreur machine";
                          }

                          // Default fallback
                          return "Erreur";
                        })()}
                      </span>
                    </button>
                  </PopoverTrigger>

                  {/* Error popover content - unchanged */}
                  {(machineErrorMessage ||
                    pyodideError ||
                    hasError(machineError)) && (
                    <ErrorPopoverContent
                      machineError={
                        machineError != 0xdd ? machineError : undefined
                      }
                      isPairingError={isPairingError}
                      errorMessage={machineErrorMessage}
                      pyodideError={pyodideError}
                    />
                  )}
                </Popover>
              </div>
            </div>
          </div>
        </div>
      </header>
    </TooltipProvider>
  );
}
