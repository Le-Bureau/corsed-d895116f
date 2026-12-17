import type { PoleKey } from "@/lib/poles";
import barrageBarchetta from "@/assets/realisations/barrage-barchetta-modele-3d.webp";
import cabCentreTechnique from "@/assets/realisations/cab-centre-technique.webp";
import cosecPanneaux from "@/assets/realisations/cosec-arinella-panneaux-solaires.webp";
import spectraThermique from "@/assets/tools/spectra-thermique.webp";

export interface RealisationFigure {
  value: string;
  label: string;
}

export interface Realisation {
  slug: string;
  client: string;
  location: string;
  date: string;
  pole: PoleKey;
  service: string;
  serviceHref: string;
  title: string;
  summary: string;
  figures: RealisationFigure[];
  image: string;
  imageAlt: string;
  // Keep `image` even when the linked article has its own cover.
  keepImage?: boolean;
  // Blog write-up. Optional: a mission can be listed before its article is published.
  articleSlug?: string;
}

const STORAGE =
  "https://jqiilolffxtjruvivnhf.supabase.co/storage/v1/object/public/blog-covers";

// Most recent first. Each entry links to its full write-up on the blog.
export const REALISATIONS: Realisation[] = [
  {
    slug: "barrage-barchetta-photogrammetrie",
    client: "Barrage de Barchetta",
    location: "Barchetta, Haute-Corse",
    date: "Novembre 2026",
    pole: "diagnostic",
    service: "Photogrammétrie",
    serviceHref: "/pole/diagnostic/photogrammetrie",
    title: "Le barrage de Barchetta modélisé en 3D par drone",
    summary:
      "Relevé photogrammétrique de l'ouvrage et de ses abords : un vol à la verticale, un vol en oblique, puis des prises de vue manuelles au plus près des détails. Les photos sont assemblées en un modèle 3D texturé du barrage, des berges et du lit de la rivière.",
    figures: [
      { value: "476", label: "photos prises" },
      { value: "3", label: "vols complémentaires" },
      { value: "20 min", label: "de prise de vue" },
    ],
    image: barrageBarchetta,
    imageAlt:
      "Modèle 3D du barrage de Barchetta et de ses berges, reconstruit à partir de photos prises par drone",
  },
  {
    slug: "cosec-arinella-nettoyage-panneaux-solaires",
    client: "Communauté d'Agglomération de Bastia",
    location: "Bastia",
    date: "Novembre 2026",
    pole: "nettoyage",
    service: "Nettoyage de panneaux solaires",
    serviceHref: "/pole/nettoyage/panneaux-solaires",
    title: "Les panneaux solaires du COSEC de l'Arinella nettoyés par drone",
    summary:
      "Après l'inspection des toitures à l'été 2026, la CAB nous a confié le nettoyage du champ photovoltaïque et des vitrages de cet équipement sportif. Le drone est alimenté en eau depuis le sol : personne ne marche sur les modules, et le bâtiment reste ouvert.",
    figures: [
      { value: "900 m²", label: "de panneaux solaires" },
      { value: "2", label: "surfaces : panneaux et vitrages" },
      { value: "0", label: "nacelle ni échafaudage" },
    ],
    image: cosecPanneaux,
    imageAlt:
      "Toiture photovoltaïque du COSEC de l'Arinella à Bastia, vue par drone",
    articleSlug: "nettoyage-panneaux-solaires-drone-cosec-arinella-bastia",
  },
  {
    slug: "cab-inspection-toitures",
    client: "Communauté d'Agglomération de Bastia",
    location: "Bastia",
    date: "Juillet 2026",
    pole: "diagnostic",
    service: "Inspection visuelle de toitures",
    serviceHref: "/pole/diagnostic/visuel",
    title: "Deux bâtiments publics inspectés en une journée",
    summary:
      "Un équipement sportif et un bâtiment technique, sans nacelle ni cordiste. Chaque point relevé est classé par priorité et localisé sur le modèle 3D pour piloter le budget d'entretien.",
    figures: [
      { value: "2", label: "bâtiments publics" },
      { value: "1", label: "journée sur site" },
      { value: "3D", label: "modèle livré sur Axio" },
    ],
    image: cabCentreTechnique,
    imageAlt:
      "Nouveau centre technique de la Communauté d'Agglomération de Bastia, vu par drone",
    // The article cover shows the COSEC, already pictured in the entry above.
    keepImage: true,
    articleSlug: "inspection-toiture-drone-cab-bastia",
  },
  {
    slug: "tenergie-thermographie-centrale",
    client: "Tenergie",
    location: "Propriano, Corse-du-Sud",
    date: "Juin 2026",
    pole: "diagnostic",
    service: "Thermographie photovoltaïque",
    serviceHref: "/pole/diagnostic/thermique",
    title: "Une centrale solaire au sol inspectée en une heure de vol",
    summary:
      "Inspection thermographique de chaque module d'une centrale au sol, en pleine production. Les anomalies sont classées par priorité et positionnées sur l'orthomosaïque dans Spectra pour guider la maintenance.",
    figures: [
      { value: "1 MWc", label: "centrale au sol" },
      { value: "1 h", label: "de vol sur site" },
      { value: "½ j", label: "de traitement des données" },
    ],
    // Fallback until the article has its own cover image.
    image: spectraThermique,
    imageAlt: "Orthomosaïque thermique d'une centrale photovoltaïque au sol dans Spectra",
    articleSlug:
      "inspection-thermique-centrale-photovoltaique-tenergie-propriano",
  },
  {
    slug: "canari-fixation-amiante",
    client: "Térélian (groupe Vinci)",
    location: "Canari, Cap Corse",
    date: "Mai 2026",
    pole: "nettoyage",
    service: "Fixation amiante par pulvérisation",
    serviceHref: "/pole/nettoyage/fixation-amiante",
    title: "Fixation amiante sur l'ancienne usine de Canari",
    summary:
      "Fin de démantèlement d'un site ADEME à flanc de falaise. Le drone a traité les zones résiduelles les plus volatiles pendant que l'équipe restait en zone verte, à 200 mètres de tuyau.",
    figures: [
      { value: "1 500", label: "m² traités" },
      { value: "7", label: "zones distinctes" },
      { value: "6 h", label: "de vol effectif" },
    ],
    image: `${STORAGE}/covers/unassigned/f0df5fd1-8799-4e24-b582-635d1ab98dc1.webp`,
    imageAlt:
      "Drone pulvérisant un fixateur sur l'ancienne usine d'amiante de Canari",
    articleSlug: "canari-fixation-amiante-drone-terelian-vinci",
  },
];
