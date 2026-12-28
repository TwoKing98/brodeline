// Modifié pour Brodeline (décembre 2026), voir NOTICE.
/**
 * Brother PP1 Protocol Error Codes
 * Based on App/Asura.Core/Models/SewingMachineError.cs
 */

export const SewingMachineError = {
  NeedlePositionError: 0x00,
  SafetyError: 0x01,
  LowerThreadSafetyError: 0x02,
  LowerThreadFreeError: 0x03,
  RestartError10: 0x10,
  RestartError11: 0x11,
  RestartError12: 0x12,
  RestartError13: 0x13,
  RestartError14: 0x14,
  RestartError15: 0x15,
  RestartError16: 0x16,
  RestartError17: 0x17,
  RestartError18: 0x18,
  RestartError19: 0x19,
  RestartError1A: 0x1a,
  RestartError1B: 0x1b,
  RestartError1C: 0x1c,
  NeedlePlateError: 0x20,
  ThreadLeverError: 0x21,
  UpperThreadError: 0x60,
  LowerThreadError: 0x61,
  UpperThreadSewingStartError: 0x62,
  PRWiperError: 0x63,
  HoopError: 0x70,
  NoHoopError: 0x71,
  InitialHoopError: 0x72,
  RegularInspectionError: 0x80,
  Setting: 0x98,
  None: 0xdd,
  Unknown: 0xee,
  OtherError: 0xff,
} as const;

/**
 * Detailed error information with title, description, and solution steps
 */
interface ErrorInfo {
  title: string;
  /** Short name for badge display (max 15 characters) */
  shortName: string;
  description: string;
  solutions: string[];
  /** If true, this "error" is really just an informational step, not a real error */
  isInformational?: boolean;
}

/**
 * Detailed error messages with actionable solutions
 * Only errors with verified solutions are included here
 */
const ERROR_DETAILS: Record<number, ErrorInfo> = {
  [SewingMachineError.NeedlePositionError]: {
    title: "L’aiguille est en bas",
    shortName: "Aiguille basse",
    description:
      "L’aiguille est en position basse et doit être relevée avant de continuer.",
    solutions: [
      "Appuie sur la touche de position de l’aiguille pour la relever",
    ],
  },
  [SewingMachineError.SafetyError]: {
    title: "Erreur sécurité",
    shortName: "Erreur sécurité",
    description: "La machine détecte un problème de fonctionnement.",
    solutions: [
      "Retire le fil sur le dessus du tissu, puis retire l’aiguille",
      "Retire le fil sous le tissu et enlève tous les fils du boîtier de canette",
      "Vérifie que le boîtier de canette n’est ni rayé ni sale",
      "Remets l’aiguille à broder",
      "Vérifie que la canette est bien placée",
    ],
  },
  [SewingMachineError.LowerThreadSafetyError]: {
    title: "Sécurité du fil inférieur",
    shortName: "Fil inférieur",
    description: "La sécurité du bobineur de canette est activée.",
    solutions: ["Vérifie si le fil est emmêlé"],
  },
  [SewingMachineError.LowerThreadFreeError]: {
    title: "Fil inférieur libre",
    shortName: "Fil inférieur",
    description: "Problème avec le fil inférieur.",
    solutions: ["Fais glisser l’axe du bobineur vers l’avant"],
  },
  [SewingMachineError.RestartError10]: {
    title: "Redémarrage nécessaire",
    shortName: "Redémarrage",
    description: "Un dysfonctionnement s’est produit.",
    solutions: ["Éteins la machine, puis rallume-la"],
  },
  [SewingMachineError.RestartError11]: {
    title: "Redémarrage nécessaire (M519411)",
    shortName: "Redémarrage",
    description: "Un dysfonctionnement s’est produit. Code d’erreur : M519411",
    solutions: [
      "Éteins la machine, puis rallume-la",
      "Si le problème continue, note le code d’erreur M519411 et contacte l’assistance",
    ],
  },
  [SewingMachineError.RestartError12]: {
    title: "Redémarrage nécessaire (M519412)",
    shortName: "Redémarrage",
    description: "Un dysfonctionnement s’est produit. Code d’erreur : M519412",
    solutions: [
      "Éteins la machine, puis rallume-la",
      "Si le problème continue, note le code d’erreur M519412 et contacte l’assistance",
    ],
  },
  [SewingMachineError.RestartError13]: {
    title: "Redémarrage nécessaire (M519413)",
    shortName: "Redémarrage",
    description: "Un dysfonctionnement s’est produit. Code d’erreur : M519413",
    solutions: [
      "Éteins la machine, puis rallume-la",
      "Si le problème continue, note le code d’erreur M519413 et contacte l’assistance",
    ],
  },
  [SewingMachineError.RestartError14]: {
    title: "Redémarrage nécessaire (M519414)",
    shortName: "Redémarrage",
    description: "Un dysfonctionnement s’est produit. Code d’erreur : M519414",
    solutions: [
      "Éteins la machine, puis rallume-la",
      "Si le problème continue, note le code d’erreur M519414 et contacte l’assistance",
    ],
  },
  [SewingMachineError.RestartError15]: {
    title: "Redémarrage nécessaire (M519415)",
    shortName: "Redémarrage",
    description: "Un dysfonctionnement s’est produit. Code d’erreur : M519415",
    solutions: [
      "Éteins la machine, puis rallume-la",
      "Si le problème continue, note le code d’erreur M519415 et contacte l’assistance",
    ],
  },
  [SewingMachineError.RestartError16]: {
    title: "Redémarrage nécessaire (M519416)",
    shortName: "Redémarrage",
    description: "Un dysfonctionnement s’est produit. Code d’erreur : M519416",
    solutions: [
      "Éteins la machine, puis rallume-la",
      "Si le problème continue, note le code d’erreur M519416 et contacte l’assistance",
    ],
  },
  [SewingMachineError.RestartError17]: {
    title: "Redémarrage nécessaire (M519417)",
    shortName: "Redémarrage",
    description: "Un dysfonctionnement s’est produit. Code d’erreur : M519417",
    solutions: [
      "Éteins la machine, puis rallume-la",
      "Si le problème continue, note le code d’erreur M519417 et contacte l’assistance",
    ],
  },
  [SewingMachineError.RestartError18]: {
    title: "Redémarrage nécessaire (M519418)",
    shortName: "Redémarrage",
    description: "Un dysfonctionnement s’est produit. Code d’erreur : M519418",
    solutions: [
      "Éteins la machine, puis rallume-la",
      "Si le problème continue, note le code d’erreur M519418 et contacte l’assistance",
    ],
  },
  [SewingMachineError.RestartError19]: {
    title: "Redémarrage nécessaire (M519419)",
    shortName: "Redémarrage",
    description: "Un dysfonctionnement s’est produit. Code d’erreur : M519419",
    solutions: [
      "Éteins la machine, puis rallume-la",
      "Si le problème continue, note le code d’erreur M519419 et contacte l’assistance",
    ],
  },
  [SewingMachineError.RestartError1A]: {
    title: "Redémarrage nécessaire (M51941A)",
    shortName: "Redémarrage",
    description: "Un dysfonctionnement s’est produit. Code d’erreur : M51941A",
    solutions: [
      "Éteins la machine, puis rallume-la",
      "Si le problème continue, note le code d’erreur M51941A et contacte l’assistance",
    ],
  },
  [SewingMachineError.RestartError1B]: {
    title: "Redémarrage nécessaire (M51941B)",
    shortName: "Redémarrage",
    description: "Un dysfonctionnement s’est produit. Code d’erreur : M51941B",
    solutions: [
      "Éteins la machine, puis rallume-la",
      "Si le problème continue, note le code d’erreur M51941B et contacte l’assistance",
    ],
  },
  [SewingMachineError.RestartError1C]: {
    title: "Redémarrage nécessaire (M51941C)",
    shortName: "Redémarrage",
    description: "Un dysfonctionnement s’est produit. Code d’erreur : M51941C",
    solutions: [
      "Éteins la machine, puis rallume-la",
      "Si le problème continue, note le code d’erreur M51941C et contacte l’assistance",
    ],
  },
  [SewingMachineError.NeedlePlateError]: {
    title: "Erreur de plaque à aiguille",
    shortName: "Plaque aiguille",
    description: "Vérifie le couvercle de la plaque à aiguille.",
    solutions: [
      "Remets le couvercle de la plaque à aiguille",
      "Vérifie le boîtier de canette (mal placé, rayé, etc.), puis remets le couvercle de la plaque à aiguille",
    ],
  },
  [SewingMachineError.ThreadLeverError]: {
    title: "Erreur du levier d’enfilage",
    shortName: "Levier enfilage",
    description: "Le levier d’enfilage n’est pas dans sa position de départ.",
    solutions: ["Remets le levier d’enfilage dans sa position de départ"],
  },
  [SewingMachineError.UpperThreadError]: {
    title: "Erreur du fil supérieur",
    shortName: "Fil supérieur",
    description: "Vérifie et réenfile le fil supérieur.",
    solutions: [
      "Vérifie le fil supérieur et réenfile-le",
      "Si le problème continue, change l’aiguille à broder, puis vérifie le fil supérieur et réenfile-le",
    ],
  },
  [SewingMachineError.LowerThreadError]: {
    title: "Erreur du fil inférieur",
    shortName: "Fil inférieur",
    description: "Le fil de canette est presque fini.",
    solutions: [
      "Remplace le fil de canette",
      "Enroule le fil dans le bon sens sur la canette vide, puis remets la canette",
    ],
  },
  [SewingMachineError.UpperThreadSewingStartError]: {
    title: "Erreur du fil supérieur au départ",
    shortName: "Fil supérieur",
    description: "Vérifie et réenfile le fil supérieur.",
    solutions: [
      "Appuie sur le bouton Accepter pour effacer l’erreur",
      "Vérifie le fil supérieur et réenfile-le",
      "Si le problème continue, change l’aiguille à broder, puis vérifie le fil supérieur et réenfile-le",
    ],
  },
  [SewingMachineError.PRWiperError]: {
    title: "Erreur du tire-fil",
    shortName: "Tire-fil",
    description: "Erreur du tire-fil (PR Wiper).",
    solutions: ["Appuie sur le bouton Accepter pour effacer l’erreur"],
  },
  [SewingMachineError.HoopError]: {
    title: "Erreur de cadre",
    shortName: "Erreur de cadre",
    description: "Ce cadre à broder ne peut pas être utilisé.",
    solutions: ["Utilise un autre cadre adapté au motif"],
  },
  [SewingMachineError.NoHoopError]: {
    title: "Aucun cadre détecté",
    shortName: "Pas de cadre",
    description: "Aucun cadre n’est fixé.",
    solutions: ["Fixe le cadre à broder"],
  },
  [SewingMachineError.InitialHoopError]: {
    title: "Initialisation de la machine nécessaire",
    shortName: "Initialisation",
    description: "La machine doit d’abord se remettre à sa position de départ.",
    solutions: [
      "Retire complètement le cadre à broder de la machine",
      "Appuie sur le bouton Accepter",
      "Attends que la machine termine son initialisation",
      "Une fois l’initialisation terminée, remets le cadre",
      "La machine devrait maintenant bien reconnaître le cadre",
    ],
    isInformational: true, // This is a normal initialization step, not an error
  },
  [SewingMachineError.RegularInspectionError]: {
    title: "Entretien régulier nécessaire",
    shortName: "Entretien",
    description:
      "Un entretien préventif est conseillé. Ce message apparaît quand l’entretien est à faire.",
    solutions: ["Contacte le service après-vente"],
  },
  [SewingMachineError.Setting]: {
    title: "Erreur réglage",
    shortName: "Erreur réglage",
    description: "Le nombre de points ne peut pas être changé.",
    solutions: ["Ce réglage ne peut pas être modifié pour le moment"],
  },
};

/**
 * Simple error titles for all error codes
 */
const ERROR_MESSAGES: Record<number, string> = {
  [SewingMachineError.NeedlePositionError]: "Erreur de position de l’aiguille",
  [SewingMachineError.SafetyError]: "Erreur sécurité",
  [SewingMachineError.LowerThreadSafetyError]: "Sécurité du fil inférieur",
  [SewingMachineError.LowerThreadFreeError]: "Fil inférieur libre",
  [SewingMachineError.RestartError10]: "Redémarrage nécessaire (0x10)",
  [SewingMachineError.RestartError11]: "Redémarrage nécessaire (0x11)",
  [SewingMachineError.RestartError12]: "Redémarrage nécessaire (0x12)",
  [SewingMachineError.RestartError13]: "Redémarrage nécessaire (0x13)",
  [SewingMachineError.RestartError14]: "Redémarrage nécessaire (0x14)",
  [SewingMachineError.RestartError15]: "Redémarrage nécessaire (0x15)",
  [SewingMachineError.RestartError16]: "Redémarrage nécessaire (0x16)",
  [SewingMachineError.RestartError17]: "Redémarrage nécessaire (0x17)",
  [SewingMachineError.RestartError18]: "Redémarrage nécessaire (0x18)",
  [SewingMachineError.RestartError19]: "Redémarrage nécessaire (0x19)",
  [SewingMachineError.RestartError1A]: "Redémarrage nécessaire (0x1A)",
  [SewingMachineError.RestartError1B]: "Redémarrage nécessaire (0x1B)",
  [SewingMachineError.RestartError1C]: "Redémarrage nécessaire (0x1C)",
  [SewingMachineError.NeedlePlateError]: "Erreur de plaque à aiguille",
  [SewingMachineError.ThreadLeverError]: "Erreur du levier d’enfilage",
  [SewingMachineError.UpperThreadError]: "Erreur du fil supérieur",
  [SewingMachineError.LowerThreadError]: "Erreur du fil inférieur",
  [SewingMachineError.UpperThreadSewingStartError]:
    "Erreur du fil supérieur au départ",
  [SewingMachineError.PRWiperError]: "Erreur du tire-fil",
  [SewingMachineError.HoopError]: "Erreur de cadre",
  [SewingMachineError.NoHoopError]: "Aucun cadre détecté",
  [SewingMachineError.InitialHoopError]: "Erreur de position initiale du cadre",
  [SewingMachineError.RegularInspectionError]: "Entretien régulier nécessaire",
  [SewingMachineError.Setting]: "Erreur réglage",
  [SewingMachineError.Unknown]: "Erreur inconnue",
  [SewingMachineError.OtherError]: "Autre erreur",
};

/**
 * Get human-readable error message for an error code
 */
export function getErrorMessage(errorCode: number | undefined): string | null {
  // Handle undefined or null
  if (errorCode === undefined || errorCode === null) {
    return null;
  }

  // 0xDD (221) is the default "no error" value
  if (errorCode === SewingMachineError.None) {
    return null; // No error to display
  }

  // Look up known error message
  const message = ERROR_MESSAGES[errorCode];
  if (message) {
    return message;
  }

  // Unknown error code
  return `Erreur machine ${errorCode} (0x${errorCode.toString(16).toUpperCase().padStart(2, "0")})`;
}

/**
 * Check if error code represents an actual error condition
 */
export function hasError(errorCode: number | undefined): boolean {
  return (
    errorCode !== undefined &&
    errorCode !== null &&
    errorCode !== SewingMachineError.None
  );
}

/**
 * Get detailed error information including title, description, and solutions
 */
export function getErrorDetails(
  errorCode: number | undefined,
): ErrorInfo | null {
  // Handle undefined or null
  if (errorCode === undefined || errorCode === null) {
    return null;
  }

  // 0xDD (221) is the default "no error" value
  if (errorCode === SewingMachineError.None) {
    return null;
  }

  // Look up known error details with solutions
  const details = ERROR_DETAILS[errorCode];
  if (details) {
    return details;
  }

  // For errors without detailed solutions, return basic info
  const errorTitle = ERROR_MESSAGES[errorCode];
  if (errorTitle) {
    return {
      title: errorTitle,
      shortName: errorTitle.length > 15 ? "Erreur machine" : errorTitle,
      description: "Regarde l’affichage de la machine pour en savoir plus.",
      solutions: [
        "Consulte le manuel de ta machine",
        "Vérifie le code d’erreur sur la machine",
        "Contacte l’assistance si le problème continue",
      ],
    };
  }

  // Unknown error code
  return {
    title: `Erreur machine 0x${errorCode.toString(16).toUpperCase().padStart(2, "0")}`,
    shortName: "Erreur machine",
    description: "La machine a envoyé un code d’erreur inconnu.",
    solutions: [
      "Note le code d’erreur et consulte le manuel de ta machine",
      "Éteins et rallume la machine",
      "Si l’erreur continue, contacte l’assistance avec ce code",
    ],
  };
}

/**
 * Get the number of stitches to roll back for a given error code.
 * Returns null if the error does not trigger automatic rollback.
 * Based on Artspira ChangeStitchForError logic.
 */
export function getErrorStitchRollback(errorCode: number): number | null {
  switch (errorCode) {
    case SewingMachineError.UpperThreadError:
      return 6;
    case SewingMachineError.LowerThreadError:
      return 2;
    case SewingMachineError.UpperThreadSewingStartError:
      return 21;
    default:
      return null;
  }
}

/**
 * Export ErrorInfo type for use in other files
 */
export type { ErrorInfo };
