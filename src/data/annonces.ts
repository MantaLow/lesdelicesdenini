import type { Annonce } from "@/types/contenu";

/**
 * Bandeau d'annonce temporaire (ex. date limite des commandes de Noël).
 * Passer `active` à `true` et renseigner le message et les dates.
 */
export const annonce: Annonce = {
  active: false,
  message: "",
  debut: null,
  fin: null,
};
