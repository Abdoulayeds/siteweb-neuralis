/** Écrit à la main pour donner le même texte au build et dans tous les navigateurs. */
export const fcfa = (amount: number) => `${String(Math.round(amount)).replace(/\B(?=(\d{3})+$)/g, "\u202f")}\u00a0FCFA`;
export const plural = (count: number, word: string) => `${count} ${word}${count > 1 ? "s" : ""}`;
/** Garde les chiffres d'une saisie : « 7 500 » donne 7500. */
export const amountOf = (text: string) => Number(text.replace(/\D/g, "").slice(0, 9));
