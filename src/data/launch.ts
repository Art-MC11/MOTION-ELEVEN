// Offre de lancement Motion Eleven — à modifier ici uniquement.
// Utilisé par le site (page /offre-lancement/, bandeau, commande) ET par le paiement Stripe
// (netlify/lib/shared.mts) : le prix encaissé est toujours celui écrit ici.
//
// À chaque client signé : baisser `spotsLeft` de 1, puis publier.
// À 0, l'offre se ferme toute seule (bandeau masqué, paiement au prix normal).

export const launch = {
  active: true,
  totalSpots: 10,
  spotsLeft: 10,
  // Prix de création pendant l'offre (HT). L'abonnement mensuel reste inchangé.
  prices: { starter: 290, business: 490, ecommerce: 740 } as Record<string, number>,
  bonus: { name: "Animation de votre logo", value: 150 },
};

export const launchOpen = () => launch.active && launch.spotsLeft > 0;

export const launchPrice = (key: string, normal: number) =>
  launchOpen() && launch.prices[key] ? launch.prices[key] : normal;
