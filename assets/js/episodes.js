/*
 * DATANEX — liste des épisodes vidéo.
 *
 * POUR AJOUTER UN ÉPISODE : copie un objet du tableau, place-le en tête de
 * liste (les épisodes sont affichés du plus récent au plus ancien), puis
 * change ses champs. Rien d'autre à modifier.
 *
 *   number   : numéro d'épisode (nombre, 1, 2, 3…)
 *   title    : titre affiché sur la carte
 *   summary  : 1 à 2 phrases de description
 *   tags     : 1 à 3 mots-clés courts
 *   duration : durée affichée (ex. « 40 s »), facultatif
 *   url      : lien vers la vidéo (par défaut : le profil TikTok)
 *   art      : illustration vectorielle de la vignette : 'message' | 'ip' | 'vpn'
 *              (laisser 'generic' pour une vignette neutre)
 */
window.DATANEX_EPISODES = [
  {
    number: 3,
    title: "C’est quoi un VPN et à quoi ça sert ?",
    summary:
      "Réseau privé virtuel : un tunnel chiffré qui protège tes échanges, masque ton adresse IP et renforce ta confidentialité en ligne.",
    tags: ["Cybersécurité", "Réseaux"],
    duration: "52 s",
    url: "https://www.tiktok.com/@datanex.tech",
    art: "vpn",
  },
  {
    number: 2,
    title: "Comprendre l’adresse IP",
    summary:
      "Chaque appareil en ligne possède une adresse. Découvre à quoi elle sert et comment elle guide tes données.",
    tags: ["Réseaux", "Internet"],
    duration: "40 s",
    url: "https://www.tiktok.com/@datanex.tech",
    art: "ip",
  },
  {
    number: 1,
    title: "Que se passe-t-il quand tu envoies un message ?",
    summary:
      "Un simple « Envoyer » cache un voyage à travers le monde : routeurs, câbles, serveurs. On suit ton message pas à pas.",
    tags: ["Internet", "Réseaux"],
    duration: "40 s",
    url: "https://www.tiktok.com/@datanex.tech",
    art: "message",
  },
];

window.DATANEX_TIKTOK = "https://www.tiktok.com/@datanex.tech";
