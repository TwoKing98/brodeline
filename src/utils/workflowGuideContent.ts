// Modifié pour Brodeline (décembre 2026), voir NOTICE.
/**
 * Workflow step guide content
 *
 * Provides contextual guidance for each workflow step based on machine state
 */

import { MachineStatus } from "../types/machine";

export interface GuideContent {
  type: "info" | "warning" | "success" | "error" | "progress";
  title: string;
  description: string;
  items: string[];
}

/**
 * Get guide content for a specific workflow step
 *
 * @param stepId - The workflow step ID (1-8)
 * @param machineStatus - Current machine status for dynamic content
 * @returns Guide content with type, title, description, and items
 */
export function getGuideContent(
  stepId: number,
  machineStatus: MachineStatus,
): GuideContent | null {
  switch (stepId) {
    case 1:
      return {
        type: "info",
        title: "Étape 1 : Connecter la machine",
        description:
          "Pour commencer, connecte ta machine à broder Brother en Bluetooth.",
        items: [
          "Vérifie que la machine est allumée",
          "Active le Bluetooth sur la machine",
          "Clique sur le bouton « Connecter la machine »",
        ],
      };

    case 2:
      return {
        type: "info",
        title: "Étape 2 : Initialiser la machine",
        description:
          "Il faut retirer le cadre pour que la machine se remette à sa position de départ.",
        items: [
          "Retire complètement le cadre à broder de la machine",
          "Appuie sur le bouton Accepter de la machine",
          "Attends que la machine termine son initialisation",
          "Une fois l’initialisation terminée, remets le cadre",
          "La machine devrait maintenant bien reconnaître le cadre",
        ],
      };

    case 3:
      return {
        type: "info",
        title: "Étape 3 : Charger ton motif",
        description:
          "Choisis un fichier de broderie PES sur ton ordinateur pour le voir et l’envoyer.",
        items: [
          "Clique sur « Choisir un fichier PES » dans la partie Fichier du motif",
          "Sélectionne ton motif de broderie (fichier .pes)",
          "Regarde l’aperçu du motif",
          "Tu peux faire glisser le motif pour le placer",
        ],
      };

    case 4:
      return {
        type: "info",
        title: "Étape 4 : Envoyer le motif à la machine",
        description: "Envoie ton motif à la machine pour préparer la broderie.",
        items: [
          "Vérifie sur l’aperçu que le motif est bien placé",
          "Vérifie que la taille du motif convient à ton cadre",
          "Clique sur « Envoyer » quand tout est prêt",
          "Attends la fin de l’envoi (cela peut prendre une minute)",
        ],
      };

    case 5:
      // Check machine status for substates
      if (machineStatus === MachineStatus.MASK_TRACE_LOCK_WAIT) {
        return {
          type: "warning",
          title: "Action nécessaire sur la machine",
          description: "La machine est prête à faire le tour du motif.",
          items: [
            "Appuie sur le bouton de la machine pour confirmer et lancer le tour du motif",
            "Vérifie que le cadre est bien fixé",
            "Vérifie que rien ne gêne autour de l’aiguille",
          ],
        };
      }
      if (machineStatus === MachineStatus.MASK_TRACING) {
        return {
          type: "progress",
          title: "Tour du motif en cours",
          description: "La machine fait le tour du motif. Patiente…",
          items: [
            "Regarde la machine suivre le contour",
            "Vérifie que le motif tient dans ton cadre",
            "N’interromps pas la machine",
          ],
        };
      }
      return {
        type: "info",
        title: "Étape 5 : Faire le tour du motif",
        description:
          "Ce tour permet à la machine de vérifier les limites du motif.",
        items: [
          "Clique sur « Faire le tour du motif » dans la partie Avancement de la broderie",
          "La machine va suivre le contour du motif",
          "Cela permet de vérifier que le cadre est bien placé",
        ],
      };

    case 6:
      return {
        type: "success",
        title: "Étape 6 : Prête à broder !",
        description: "La machine est prête à broder ton motif.",
        items: [
          "Vérifie que tes couleurs de fil sont les bonnes",
          "Vérifie que le tissu est bien tendu dans le cadre",
          "Clique sur « Lancer la broderie » quand tout est prêt",
        ],
      };

    case 7:
      // Check for substates
      if (machineStatus === MachineStatus.COLOR_CHANGE_WAIT) {
        return {
          type: "warning",
          title: "Changement de fil nécessaire",
          description:
            "La machine a besoin d’une autre couleur de fil pour continuer.",
          items: [
            "Regarde les blocs de couleur pour savoir quel fil mettre",
            "Mets la bonne couleur de fil",
            "Appuie sur le bouton de la machine pour reprendre la broderie",
          ],
        };
      }
      if (
        machineStatus === MachineStatus.PAUSE ||
        machineStatus === MachineStatus.STOP ||
        machineStatus === MachineStatus.SEWING_INTERRUPTION
      ) {
        return {
          type: "warning",
          title: "Broderie en pause",
          description: "La broderie a été mise en pause ou interrompue.",
          items: [
            "Vérifie que tout va bien sur la machine",
            "Clique sur « Reprendre la broderie » pour continuer",
            "La machine reprendra là où elle s’est arrêtée",
          ],
        };
      }
      return {
        type: "progress",
        title: "Étape 7 : Broderie en cours",
        description:
          "Ta broderie est en cours. Suis son avancement dans le panneau.",
        items: [
          "Suis la barre d’avancement et le nombre de points",
          "La machine s’arrêtera quand il faudra changer de couleur",
          "Ne laisse pas la machine sans surveillance",
        ],
      };

    case 8:
      return {
        type: "success",
        title: "Étape 8 : Broderie terminée !",
        description: "Ta broderie est finie. Bravo !",
        items: [
          "Retire le cadre de la machine",
          "Appuie sur le bouton Accepter de la machine",
          "Retire délicatement ta broderie",
          "Coupe les fils de liaison et les fils qui dépassent",
          "Clique sur « Supprimer le motif » pour commencer un nouveau projet",
        ],
      };

    default:
      return null;
  }
}
