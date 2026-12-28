// Modifié pour Brodeline (décembre 2026), voir NOTICE.
/**
 * Workflow step definitions for the embroidery process
 */

export interface WorkflowStep {
  readonly id: number;
  readonly label: string;
  readonly description: string;
}

export const WORKFLOW_STEPS: readonly WorkflowStep[] = [
  { id: 1, label: "Connexion", description: "Connecter la machine" },
  {
    id: 2,
    label: "Initialiser",
    description: "Initialiser la position du cadre",
  },
  { id: 3, label: "Motif", description: "Choisir un fichier PES" },
  { id: 4, label: "Envoi", description: "Envoyer à la machine" },
  { id: 5, label: "Tour du motif", description: "Vérifier la zone du motif" },
  { id: 6, label: "Lancement", description: "Commencer la broderie" },
  { id: 7, label: "Suivi", description: "Suivre l’avancement" },
  { id: 8, label: "Terminé", description: "Finir et retirer" },
] as const;
