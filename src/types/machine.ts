// Modifié pour Brodeline (décembre 2026), voir NOTICE.
// Brother PP1 Machine Types

export const MachineStatus = {
  Initial: 0x00,
  LowerThread: 0x01,
  IDLE: 0x10,
  SEWING_WAIT: 0x11,
  SEWING_DATA_RECEIVE: 0x12,
  MASK_TRACE_LOCK_WAIT: 0x20,
  MASK_TRACING: 0x21,
  MASK_TRACE_COMPLETE: 0x22,
  SEWING: 0x30,
  SEWING_COMPLETE: 0x31,
  SEWING_INTERRUPTION: 0x32,
  COLOR_CHANGE_WAIT: 0x40,
  PAUSE: 0x41,
  STOP: 0x42,
  HOOP_AVOIDANCE: 0x50,
  HOOP_AVOIDANCEING: 0x51,
  RL_RECEIVING: 0x60,
  RL_RECEIVED: 0x61,
  None: 0xdd,
  TryConnecting: 0xff,
} as const;

export type MachineStatus = (typeof MachineStatus)[keyof typeof MachineStatus];

export const MachineStatusNames: Record<MachineStatus, string> = {
  [MachineStatus.Initial]: "À initialiser",
  [MachineStatus.LowerThread]: "Fil inférieur",
  [MachineStatus.IDLE]: "Au repos",
  [MachineStatus.SEWING_WAIT]: "Prête à broder",
  [MachineStatus.SEWING_DATA_RECEIVE]: "Réception des données",
  [MachineStatus.MASK_TRACE_LOCK_WAIT]: "Attend le tour du motif",
  [MachineStatus.MASK_TRACING]: "Tour du motif en cours",
  [MachineStatus.MASK_TRACE_COMPLETE]: "Tour du motif terminé",
  [MachineStatus.SEWING]: "Broderie en cours",
  [MachineStatus.SEWING_COMPLETE]: "Terminé",
  [MachineStatus.SEWING_INTERRUPTION]: "Interrompue",
  [MachineStatus.COLOR_CHANGE_WAIT]: "Attend le changement de fil",
  [MachineStatus.PAUSE]: "En pause",
  [MachineStatus.STOP]: "Arrêtée",
  [MachineStatus.HOOP_AVOIDANCE]: "Dégagement du cadre",
  [MachineStatus.HOOP_AVOIDANCEING]: "Dégagement du cadre en cours",
  [MachineStatus.RL_RECEIVING]: "Réception RL",
  [MachineStatus.RL_RECEIVED]: "RL reçu",
  [MachineStatus.None]: "Aucun",
  [MachineStatus.TryConnecting]: "Connexion…",
};

export interface MachineInfo {
  serialNumber: string;
  modelNumber: string;
  softwareVersion: string;
  bluetoothVersion: number;
  maxWidth: number; // in 0.1mm units
  maxHeight: number; // in 0.1mm units
  macAddress: string;
  serviceCount?: number; // Cumulative service counter
  totalCount?: number; // Total stitches sewn by machine
}

export interface PatternInfo {
  totalStitches: number;
  totalTime: number; // seconds
  speed: number; // stitches per minute
  boundLeft: number;
  boundTop: number;
  boundRight: number;
  boundBottom: number;
}

export interface SewingProgress {
  currentStitch: number;
  currentTime: number; // seconds
  stopTime: number;
  positionX: number; // in 0.1mm units
  positionY: number; // in 0.1mm units
}

export interface PenStitch {
  x: number;
  y: number;
  flags: number;
  isJump: boolean;
}

export interface PenColorBlock {
  startStitch: number;
  endStitch: number;
  colorIndex: number;
}

export interface PenData {
  stitches: PenStitch[];
  colorBlocks: PenColorBlock[];
  totalStitches: number;
  colorCount: number;
  bounds: {
    minX: number;
    maxX: number;
    minY: number;
    maxY: number;
  };
}
