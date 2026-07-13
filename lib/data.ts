import { cheminImage } from './image-path'

export type CategorieId =
  | 'personnalite'
  | 'plat'
  | 'tenue'
  | 'danse'
  | 'paysage'

export type Categorie = {
  id: CategorieId
  label: string
  labelCourt: string
  icon: string
}

export const CATEGORIES: Categorie[] = [
  { id: 'personnalite', label: 'Personnalité célèbre', labelCourt: 'Personnalité', icon: 'star' },
  { id: 'plat', label: 'Plat traditionnel', labelCourt: 'Plat', icon: 'utensils' },
  { id: 'tenue', label: 'Tenue traditionnelle', labelCourt: 'Tenue', icon: 'shirt' },
  { id: 'danse', label: 'Danse traditionnelle', labelCourt: 'Danse', icon: 'music' },
  { id: 'paysage', label: 'Paysage emblématique', labelCourt: 'Paysage', icon: 'mountain' },
]

export type Pays = {
  id: string
  nom: string
  /** Couleurs pour le drapeau stylisé CSS (2 à 3 bandes) */
  couleurs: string[]
  /** Orientation des bandes du drapeau stylisé */
  orientation: 'horizontal' | 'vertical'
}

export const PAYS: Pays[] = [
  { id: 'niger', nom: 'Niger', couleurs: ['#E05206', '#FFFFFF', '#0DB02B'], orientation: 'horizontal' },
  { id: 'mali', nom: 'Mali', couleurs: ['#14B53A', '#FCD116', '#CE1126'], orientation: 'vertical' },
  { id: 'madagascar', nom: 'Madagascar', couleurs: ['#FFFFFF', '#FC3D32', '#007E3A'], orientation: 'horizontal' },
  { id: 'gabon', nom: 'Gabon', couleurs: ['#009E60', '#FCD116', '#3A75C4'], orientation: 'horizontal' },
  { id: 'togo', nom: 'Togo', couleurs: ['#006A4E', '#FFCE00', '#D21034'], orientation: 'horizontal' },
  { id: 'comores', nom: 'Comores', couleurs: ['#FFC61E', '#FFFFFF', '#3A75C4', '#3D8E33'], orientation: 'horizontal' },
  { id: 'benin', nom: 'Bénin', couleurs: ['#008751', '#FCD116', '#E8112D'], orientation: 'vertical' },
  { id: 'guinee', nom: 'Guinée', couleurs: ['#CE1126', '#FCD116', '#009460'], orientation: 'vertical' },
  { id: 'guinee-bissau', nom: 'Guinée-Bissau', couleurs: ['#CE1126', '#FCD116', '#009E49'], orientation: 'vertical' },
  { id: 'burkina-faso', nom: 'Burkina Faso', couleurs: ['#EF2B2D', '#009E49', '#FCD116'], orientation: 'horizontal' },
  { id: 'rdc', nom: 'RDC', couleurs: ['#007FFF', '#F7D618', '#CE1021'], orientation: 'horizontal' },
  { id: 'sao-tome', nom: 'Sao Tomé-et-Principe', couleurs: ['#12AD2B', '#FFCE00', '#D21034'], orientation: 'horizontal' },
]

export const PAYS_NOMS = PAYS.map((p) => p.nom)

export type CarteImage = {
  id: string
  paysId: string
  pays: string
  categorie: CategorieId
  /** Chemin attendu de l'image statique — voir IMAGES.md */
  imagePath: string
  indiceTexte: string
  reponseCorrecte: string
  explication: string
}

type Contenu = Record<CategorieId, { indice: string; explication: string }>

const CONTENUS: Record<string, Contenu> = {
  niger: {
    personnalite: {
      indice: 'Chanteuse et diva de la musique haoussa, icône féminine du désert.',
      explication: "Le Niger a une riche tradition de musique haoussa et djerma, portée par des voix féminines célébrées dans tout le Sahel.",
    },
    plat: {
      indice: 'Bouillie de mil épicée servie avec une sauce à la viande dans le Sahel.',
      explication: "Le dan wake et les plats à base de mil et de niébé sont des piliers de la cuisine nigérienne, adaptée au climat sahélien.",
    },
    tenue: {
      indice: 'Grand boubou brodé et turban touareg indigo protégeant du sable.',
      explication: "Le chèche indigo des Touaregs et les boubous brodés sont emblématiques des populations du nord désertique du Niger.",
    },
    danse: {
      indice: 'Danse de séduction masculine où les hommes se maquillent lors du Gerewol.',
      explication: "Le Gerewol des Wodaabe est un célèbre concours de beauté masculine où les hommes dansent et se maquillent pour séduire.",
    },
    paysage: {
      indice: "Dunes du Ténéré et massif de l'Aïr, immensité de sable et de roche.",
      explication: "Le désert du Ténéré et les montagnes de l'Aïr comptent parmi les paysages sahariens les plus spectaculaires du monde.",
    },
  },
  mali: {
    personnalite: {
      indice: 'Couple mythique de la musique mandingue, ambassadeurs mondiaux du blues du désert.',
      explication: "Le Mali est un géant de la musique africaine, du blues touareg aux griots mandingues connus sur toutes les scènes internationales.",
    },
    plat: {
      indice: 'Riz au gras à la sauce tomate et à la viande, plat de fête national.',
      explication: "Le tiép (riz au gras) et le tô de mil accompagnent les grandes occasions dans la vallée du Niger.",
    },
    tenue: {
      indice: 'Bogolan, tissu de coton teint à la boue fermentée aux motifs géométriques.',
      explication: "Le bogolan, tissu peint à la boue, est un art textile emblématique du pays, aujourd'hui symbole de l'identité malienne.",
    },
    danse: {
      indice: 'Danse de marionnettes et masques du peuple Bwa et Bamana.',
      explication: "Les danses de masques et de marionnettes rythment les fêtes agricoles et rituelles des sociétés bamanan et bozo.",
    },
    paysage: {
      indice: 'Falaise de grès habitée à flanc de paroi et cité de banco au bord du fleuve.',
      explication: "La falaise de Bandiagara (pays dogon) et la grande mosquée de Djenné en banco sont classées au patrimoine mondial.",
    },
  },
  madagascar: {
    personnalite: {
      indice: "Artiste emblématique de l'île, mélange de rythmes salegy et de voix envoûtante.",
      explication: "La Grande Île possède une scène musicale unique mêlant influences africaines, austronésiennes et créoles.",
    },
    plat: {
      indice: 'Riz accompagné de zébu mijoté aux brèdes, base de tous les repas.',
      explication: "Le romazava (bouillon de zébu et brèdes) et le ravitoto sont des plats nationaux, toujours servis avec du riz.",
    },
    tenue: {
      indice: "Lamba, longue étoffe de soie ou coton drapée sur les épaules.",
      explication: "Le lamba, châle tissé porté au quotidien et lors des cérémonies, est un marqueur fort de l'identité malgache.",
    },
    danse: {
      indice: 'Danse rapide des Hautes Terres accompagnée de accordéon et de valiha.',
      explication: "L'afindrafindrao et les danses salegy accompagnent fêtes et cérémonies, souvent au son de la cithare valiha.",
    },
    paysage: {
      indice: "Allée d'arbres géants au tronc en bouteille au coucher du soleil.",
      explication: "L'Allée des baobabs et les tsingy de pierre calcaire sont des paysages uniques au monde de la Grande Île.",
    },
  },
  gabon: {
    personnalite: {
      indice: 'Star de la musique afro-zouk, voix majeure de la scène urbaine du pays.',
      explication: "Le Gabon a vu naître des artistes afro-zouk et rumba de renommée continentale.",
    },
    plat: {
      indice: 'Poulet mijoté dans une sauce épaisse à la pâte de graines de courge.',
      explication: "Le nyembwe (poulet à la sauce de noix de palme) et l'odika sont des plats emblématiques de la cuisine gabonaise forestière.",
    },
    tenue: {
      indice: 'Pagne coloré en wax noué et coiffe de cérémonie des peuples du littoral.',
      explication: "Les tenues en pagne wax et les parures rituelles accompagnent les cérémonies traditionnelles gabonaises.",
    },
    danse: {
      indice: "Rite initiatique de nuit à la lumière du feu et à l'écorce d'iboga.",
      explication: "Le Bwiti, rite spirituel accompagné de danses et de l'arc musical, est une tradition centrale des peuples Fang et Mitsogho.",
    },
    paysage: {
      indice: 'Forêt équatoriale dense et plages où les éléphants viennent au bord de mer.',
      explication: "Le parc national de Loango, où la forêt rejoint l'océan, illustre la nature préservée et luxuriante du Gabon.",
    },
  },
  togo: {
    personnalite: {
      indice: 'Chanteur populaire de variété africaine, figure de la scène des années 80-90.',
      explication: "Le Togo a porté des figures de la musique et du cinéma africains reconnues bien au-delà de ses frontières.",
    },
    plat: {
      indice: 'Pâte de maïs fermentée servie avec une sauce gluante au gombo.',
      explication: "L'akpan et la pâte accompagnée de sauce gombo sont au cœur de la cuisine togolaise quotidienne.",
    },
    tenue: {
      indice: "Pagne kente tissé aux couleurs vives porté lors des fêtes du sud.",
      explication: "Les tissus tissés et le wax coloré marquent les grandes cérémonies chez les Ewé et les Mina du sud du pays.",
    },
    danse: {
      indice: "Danse rituelle vodou où les adeptes tournent en transe au son des tambours.",
      explication: "Les danses vodou, très présentes dans le sud, rythment cérémonies et festivals dédiés aux divinités.",
    },
    paysage: {
      indice: "Maisons-tours en terre fortifiées en pays Batammariba, au nord.",
      explication: "Le Koutammakou, terre des Batammariba et de leurs takienta (maisons-tours), est classé au patrimoine mondial.",
    },
  },
  comores: {
    personnalite: {
      indice: "Chanteur de twarab, musique de l'archipel aux influences swahilies et arabes.",
      explication: "La musique twarab, mêlant influences swahilies, arabes et africaines, est l'âme culturelle de l'archipel.",
    },
    plat: {
      indice: 'Langouste et poisson au lait de coco, épicés à la vanille et au girofle.',
      explication: "La cuisine comorienne marie produits de la mer, lait de coco et épices, reflet des « îles de la lune ».",
    },
    tenue: {
      indice: "Châle brodé et voile coloré, visage orné d'un masque de beauté au bois de santal.",
      explication: "Le msindzano, masque de beauté à base de bois de santal, et le shiromani coloré sont typiques des femmes comoriennes.",
    },
    danse: {
      indice: "Danse féminine lente et gracieuse exécutée lors du grand mariage.",
      explication: "Le deba et les danses du grand mariage (anda) rythment les cérémonies les plus prestigieuses de l'archipel.",
    },
    paysage: {
      indice: "Volcan actif dominant une île entourée d'un lagon turquoise.",
      explication: "Le Karthala, l'un des plus grands volcans actifs au monde, domine la Grande Comore et ses côtes volcaniques.",
    },
  },
  benin: {
    personnalite: {
      indice: 'Diva internationale à la voix puissante, ambassadrice de la musique du pays.',
      explication: "Le Bénin a offert au monde des voix majeures de la musique afro et jazz, fières de leurs racines vodou.",
    },
    plat: {
      indice: "Boulettes de purée d'igname pilée accompagnées d'une sauce arachide.",
      explication: "L'igname pilée et les sauces à l'arachide ou au gombo sont des piliers de la table béninoise.",
    },
    tenue: {
      indice: "Grand boubou en wax et parures d'apparat des cours royales d'Abomey.",
      explication: "Les tenues d'apparat rappellent le faste de l'ancien royaume du Dahomey et de sa cour d'Abomey.",
    },
    danse: {
      indice: "Danse des revenants masqués de raphia tournoyant lors des rites vodou.",
      explication: "Les Egungun (revenants) et les danses vodou sont au cœur du patrimoine spirituel béninois, berceau du vodou.",
    },
    paysage: {
      indice: "Village lacustre de maisons sur pilotis surnommé la « Venise de l'Afrique ».",
      explication: "Ganvié, cité lacustre bâtie sur pilotis sur le lac Nokoué, est l'un des paysages les plus emblématiques du Bénin.",
    },
  },
  guinee: {
    personnalite: {
      indice: "Orchestre national légendaire et guitaristes fondateurs de la musique moderne mandingue.",
      explication: "La Guinée a été un laboratoire de la musique moderne africaine avec ses orchestres nationaux et ses griots.",
    },
    plat: {
      indice: 'Riz accompagné de sauce feuille de manioc pilée et huile de palme.',
      explication: "Le riz sauce feuille (à base de manioc pilé) est un plat quotidien très apprécié en Guinée forestière et maritime.",
    },
    tenue: {
      indice: 'Boubou en bazin richement brodé porté lors des grandes fêtes.',
      explication: "Le bazin brodé et les pagnes tissés marquent les cérémonies chez les Peuls, Malinkés et Soussous.",
    },
    danse: {
      indice: 'Danse acrobatique et puissante au rythme du tambour djembé.',
      explication: "Le djembé, instrument emblématique originaire de la région, accompagne des ballets et danses réputés dans le monde entier.",
    },
    paysage: {
      indice: 'Plateaux et chutes du massif montagneux verdoyant du Fouta-Djallon.',
      explication: "Le Fouta-Djallon, château d'eau de l'Afrique de l'Ouest, offre plateaux, cascades et vallées verdoyantes.",
    },
  },
  'guinee-bissau': {
    personnalite: {
      indice: "Chanteur de gumbé, figure de la musique créole lusophone de la côte.",
      explication: "La musique gumbé, mêlant influences africaines et lusophones, est le genre emblématique du pays.",
    },
    plat: {
      indice: 'Riz au poisson et à la sauce de palme, très relevé, sur la côte atlantique.',
      explication: "Le riz, l'huile de palme et les produits de la mer dominent une cuisine marquée par l'héritage lusophone.",
    },
    tenue: {
      indice: 'Pagne tissé pano de pente et parures des peuples Balantes et Manjaques.',
      explication: "Le pano de pente, tissu tissé à la main, est un textile de prestige et un support d'échanges cérémoniels.",
    },
    danse: {
      indice: 'Danse de masques-boeufs et sorties initiatiques rythmées par les tambours.',
      explication: "Les danses masquées, notamment le vaca-bruto (masque-taureau), rythment fêtes et rites du pays.",
    },
    paysage: {
      indice: "Archipel de mangroves et d'îles où vivent hippopotames et tortues marines.",
      explication: "L'archipel des Bijagos, réserve de biosphère, est un dédale d'îles, de mangroves et de plages sauvages.",
    },
  },
  'burkina-faso': {
    personnalite: {
      indice: "Cinéaste ou musicien engagé, figure du pays « des hommes intègres ».",
      explication: "Le Burkina Faso est une capitale du cinéma africain (FESPACO) et une terre de musiciens engagés.",
    },
    plat: {
      indice: 'Pâte de mil ou de maïs (tô) servie avec une sauce gluante.',
      explication: "Le tô, pâte de céréales accompagnée de sauces variées, est le plat quotidien de la majorité des foyers burkinabè.",
    },
    tenue: {
      indice: "Coton tissé filé localement, base de l'artisanat textile du Faso danfani.",
      explication: "Le Faso danfani, coton tissé traditionnel, est devenu un symbole national de fierté et d'artisanat.",
    },
    danse: {
      indice: 'Danse de masques de feuilles et de fibres lors des fêtes de récoltes.',
      explication: "Les danses de masques bwaba et mossi, à Boromo et Dédougou, sont célébrées lors de grands festivals culturels.",
    },
    paysage: {
      indice: 'Dômes de granite arrondis et savane arborée du plateau central.',
      explication: "Les dômes de Fabédougou et les pics de Sindou dessinent des paysages de roche et de savane typiques du pays.",
    },
  },
  rdc: {
    personnalite: {
      indice: 'Roi de la rumba et de la soukous, superstar de la musique dansante africaine.',
      explication: "La RDC est le berceau de la rumba congolaise, inscrite au patrimoine immatériel de l'humanité.",
    },
    plat: {
      indice: 'Feuilles de manioc pilées mijotées, servies avec du foufou.',
      explication: "Le pondu (feuilles de manioc) et le foufou de manioc constituent la base de l'alimentation congolaise.",
    },
    tenue: {
      indice: 'Élégance extravagante des dandys en costumes colorés de la « Sape ».',
      explication: "La SAPE (Société des ambianceurs et des personnes élégantes) est un art vestimentaire congolais mondialement connu.",
    },
    danse: {
      indice: 'Déhanchés rapides et énergiques sur les rythmes de la soukous.',
      explication: "Les danses de la rumba et du ndombolo, nées à Kinshasa, ont conquis toute l'Afrique et la diaspora.",
    },
    paysage: {
      indice: 'Fleuve immense, forêt du bassin du Congo et volcans de lave à l\'est.',
      explication: "Le fleuve Congo, la forêt équatoriale et le volcan Nyiragongo comptent parmi les paysages les plus grandioses d'Afrique.",
    },
  },
  'sao-tome': {
    personnalite: {
      indice: 'Artiste de la musique créole des îles, entre puxa et ússua.',
      explication: "L'archipel possède une culture musicale créole singulière, héritée de la rencontre africaine et portugaise.",
    },
    plat: {
      indice: "Poisson grillé, banane plantain et sauce au fruit de l'arbre à pain.",
      explication: "La cuisine santoméenne marie produits de la mer, plantain, fruit à pain et cacao réputé des îles.",
    },
    tenue: {
      indice: 'Robes créoles colorées et foulards lors des fêtes de village.',
      explication: "Les tenues créoles vives accompagnent les fêtes et le théâtre dansé Tchiloli, patrimoine de l'île.",
    },
    danse: {
      indice: 'Théâtre dansé costumé mettant en scène une légende médiévale européenne.',
      explication: "Le Tchiloli, spectacle dansé et costumé unique au monde, est l'expression culturelle phare de Sao Tomé.",
    },
    paysage: {
      indice: "Pic volcanique en aiguille surgissant de la forêt tropicale humide.",
      explication: "Le Pico Cão Grande, aiguille volcanique spectaculaire, domine la forêt luxuriante de l'île équatoriale.",
    },
  },
}

export function creerCartes(): CarteImage[] {
  const cartes: CarteImage[] = []
  for (const pays of PAYS) {
    const contenu = CONTENUS[pays.id]
    for (const cat of CATEGORIES) {
      const c = contenu[cat.id]
      cartes.push({
        id: `${pays.id}-${cat.id}`,
        paysId: pays.id,
        pays: pays.nom,
        categorie: cat.id,
        imagePath: cheminImage(pays.id, cat.id),
        indiceTexte: c.indice,
        reponseCorrecte: pays.nom,
        explication: c.explication,
      })
    }
  }
  return cartes
}

export function getPays(paysId: string) {
  return PAYS.find((p) => p.id === paysId)
}

export function getCategorie(id: CategorieId) {
  return CATEGORIES.find((c) => c.id === id)!
}
