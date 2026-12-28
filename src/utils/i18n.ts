export type SupportedLocale = 'en' | 'fr' | 'es' | 'pt';

export interface LocaleOption {
  code: SupportedLocale;
  label: string;
  nativeLabel: string;
}

export const LOCALE_OPTIONS: LocaleOption[] = [
  { code: 'en', label: 'English', nativeLabel: 'English' },
  { code: 'fr', label: 'French', nativeLabel: 'Français' },
  { code: 'es', label: 'Spanish', nativeLabel: 'Español' },
  { code: 'pt', label: 'Portuguese', nativeLabel: 'Português' },
];

export interface SiteCopy {
  nav: {
    home: string;
    about: string;
    visionMission: string;
    funding: string;
    ministries: string;
    contact: string;
    donateNow: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleAccent: string;
    titleLine3: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    photoLabel: string;
    photoHint: string;
  };
  heritage: {
    heading: string;
    subheading: string;
    paragraph1: string;
    paragraph2: string;
    paragraph3: string;
    quote: string;
    visionerLabel: string;
    visionerName: string;
    visionerMeta: string;
    spiritualFatherLabel: string;
    spiritualFatherName: string;
    spiritualFatherMeta: string;
    photoLabel: string;
    photoHint: string;
  };
  visionMission: {
    heading: string;
    subheading: string;
    visionTitle: string;
    visionScriptures: string;
    visionStatement: string;
    visionBullets: [string, string, string];
    missionTitle: string;
    missionScriptures: string;
    missionStatement: string;
    missionParagraph2: string;
    christlikeLabel: string;
    christlikeQuote: string;
  };
  gallery: {
    eyebrow: string;
    heading: string;
    subheading: string;
    emptyHint: string;
  };
  partnership: {
    heading: string;
    subheading: string;
    whatWeDoLabel: string;
    whatWeDoBody: string;
    whoTitle: string;
    areasTitle: string;
    formTitle: string;
    formSubtitle: string;
  };
  funding: {
    heading: string;
    subheading: string;
    identityLead: string;
    donationsTitle: string;
    donationsBody: string;
    donationsNote: string;
    partnershipsTitle: string;
    partnershipsBody: string;
    partnershipsNote: string;
    grantsTitle: string;
    grantsBody: string;
    grantsNote: string;
    financialPromiseLabel: string;
    financialPromiseQuote: string;
    bannerCta: string;
  };
  footer: {
    tagline: string;
    links: {
      about: string;
      visionMission: string;
      gallery: string;
      funding: string;
      ministries: string;
      events: string;
      resources: string;
    };
    newsletterTitle: string;
    newsletterBody: string;
    emailPlaceholder: string;
    subscribe: string;
    subscribedMessage: string;
    copyright: string;
    privacy: string;
    terms: string;
  };
  photoSlot: {
    uploadButton: string;
    replaceButton: string;
    removeButton: string;
    formatsHint: string;
  };
}

const COPY_BY_LOCALE: Record<SupportedLocale, SiteCopy> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About Us',
      visionMission: 'Vision & Mission',
      funding: 'How We Are Funded',
      ministries: 'Partnership',
      contact: 'Contact',
      donateNow: 'Donate Now',
    },
    hero: {
      eyebrow: 'PENTECOSTAL-BASED FAITH BODY OF CHRIST · CHI',
      titleLine1: 'Welcoming You to',
      titleAccent: 'Christ Heritage',
      titleLine3: 'International',
      subtitle:
        "Showing and reflecting Jesus Christ, equipping God's people, and growing in wisdom, stature, and favour with God and man (Luke 2:52).",
      primaryCta: 'Support Our Mission',
      secondaryCta: 'Learn Our History',
      photoLabel: 'Congregation & Sanctuary Photo',
      photoHint: 'Click or drag and drop to upload your hero photograph',
    },
    heritage: {
      heading: 'Our Heritage & Purpose',
      subheading: 'About Christ Heritage International & the Visioner',
      paragraph1:
        "Christ Heritage International was founded by God through His servant, Pastor Sa'amo Shagbaor James. By the help and grace of God upon his life, he came into a personal experience of God patterned after the way Jesus Christ grew in Luke 2:52—increasing in wisdom, stature, and favour in the sight of God and man.",
      paragraph2:
        "As he walked in the reality of 1 Corinthians 2:12 and Ephesians 4:7–8 through the ministry of Luke 2:52, he continued to grow until God opened his eyes to what was written concerning his life and godliness (Hebrews 10:7). From there, he received the name, the vision, the aim, and the mission of Christ Heritage International.",
      paragraph3:
        "That mandate is born from 1 Corinthians 2:12 and Ephesians 4:7–8 working in alignment with Luke 2:52, toward the unity of the faith and the knowledge of the Son of God. Under spiritual covering and accountability, the Visioner's Spiritual Father is Pastor John Wanda of the School of the Spirit Prophetic and Prayer Ministry, Wukari, Taraba State, Nigeria.",
      quote:
        '“Till we all come in the unity of the faith, and of the knowledge of the Son of God, unto a perfect man, unto the measure of the stature of the fulness of Christ.” — Ephesians 4:13',
      visionerLabel: 'VISIONER',
      visionerName: "Pastor Sa'amo Shagbaor James",
      visionerMeta:
        'Founded through His servant · Luke 2:52 · Hebrews 10:7 · 1 Corinthians 2:12 · Ephesians 4:7–8',
      spiritualFatherLabel: 'SPIRITUAL FATHER',
      spiritualFatherName: 'Pastor John Wanda',
      spiritualFatherMeta:
        'School of the Spirit Prophetic and Prayer Ministry, Wukari, Taraba State, Nigeria',
      photoLabel: 'Heritage & Community Photo',
      photoHint: 'Click or drag and drop to upload your community photograph',
    },
    visionMission: {
      heading: 'Vision & Mission',
      subheading: 'Christ Heritage International (CHI) · Our Guiding Scriptures',
      visionTitle: 'OUR VISION',
      visionScriptures: '1 Corinthians 2:12 · Ephesians 4:7–8',
      visionStatement:
        'Showing and reflecting Jesus Christ with the help of the spiritual gift which we have received as part of our inheritance in Christ (1 Corinthians 2:12).',
      visionBullets: [
        'Living as Jesus Christ with the help of grace God has given to us',
        'Walking according to the measure of the gift of Christ (Ephesians 4:7–8)',
        'Preserving the spiritual gift received as our inheritance in Christ',
      ],
      missionTitle: 'OUR MISSION',
      missionScriptures: 'Luke 2:52 · 1 Corinthians 2:12 · Ephesians 4:7–8 · Ephesians 4:13',
      missionStatement:
        'To increase and grow just like the way Jesus Christ grew and increased in wisdom and stature, and in favour with God and man (Luke 2:52), with the help of spiritual gift and truth given to us by God in 1 Corinthians 2:12 and Ephesians 4:7–8.',
      missionParagraph2:
        'Working in alignment with Luke 2:52, we labor till we all come in the unity of the faith, and of the knowledge of the Son of God, unto a perfect man, unto the measure of the stature of the fulness of Christ (Ephesians 4:13).',
      christlikeLabel: 'LIVING AS CHRISTLIKE · JAMES 1:27',
      christlikeQuote:
        '“Pure and genuine religion in the sight of God the Father means caring for orphans and widows in their distress and refusing to let the world corrupt us.”',
    },
    gallery: {
      eyebrow: 'MINISTRY GALLERY',
      heading: 'Moments & Fellowship',
      subheading:
        'A dedicated space for photographs from our worship gatherings, outreach visits, and shared community life.',
      emptyHint: 'Select a frame to view it closely or update the photograph.',
    },
    partnership: {
      heading: 'What We Do & Partnership',
      subheading: 'Equipping God’s people and building up the church, the body of Christ',
      whatWeDoLabel: 'WHAT WE DO',
      whatWeDoBody:
        "Using the spiritual gift and truth (1 Corinthians 2:12, Ephesians 4:7–8) to equip God's people to do His work and build up the church, the body of Christ.",
      whoTitle: 'Who We Partner With',
      areasTitle: 'Areas of Partnership',
      formTitle: 'Express How You Would Like to Partner',
      formSubtitle:
        'Share your Name, Address, Phone Number, and your mind on how you would like to partner with Christ Heritage International.',
    },
    funding: {
      heading: 'How We Are Funded',
      subheading: 'Sustained by God through Luke 2:52 and faithful partners (Mark 16:15)',
      identityLead:
        'Christ Heritage International is a Pentecostal-based faith body of Christ, funded and sustained by God through the ministry of Luke 2:52 (favour with God and men), and through the gifts and donations from our partners, family, and friends—individuals and churches, the body of Christ, with a burden for the fulfillment of the Great Commission (Mark 16:15).',
      donationsTitle: 'Gifts & Donations',
      donationsBody:
        'Support from partners, family, and friends sharing a burden for the fulfillment of the Great Commission across nations.',
      donationsNote: 'Mark 16:15 · Zenith Bank, OPay & Moniepoint',
      partnershipsTitle: 'Faith Partnerships',
      partnershipsBody:
        'Individuals, student fellowships, prayer groups, business men and women, professionals, and other body of Christ standing together.',
      partnershipsNote: 'In Prayers, Training & Resources',
      grantsTitle: 'Material & Outreach Support',
      grantsBody:
        'Direct support reaching orphanage homes, widows, rural areas, the less privileged, schools, and fellowships.',
      grantsNote: 'James 1:27 · Outreaches',
      financialPromiseLabel: 'YOUR FINANCIAL PARTNERSHIP · REVELATION 3:8',
      financialPromiseQuote:
        '“Your partnership not only financially is an eternal investment with eternal and physical rewards.”',
      bannerCta: 'Specify How to Partner',
    },
    footer: {
      tagline:
        "A Pentecostal-based faith body of Christ founded through Pastor Sa'amo Shagbaor James, rooted in Luke 2:52 and Ephesians 4:13.",
      links: {
        about: 'About Us',
        visionMission: 'Vision & Mission',
        gallery: 'Gallery',
        funding: 'How We Are Funded',
        ministries: 'Partnership',
        events: 'Outreaches',
        resources: 'Scriptures',
      },
      newsletterTitle: 'Join Our Community',
      newsletterBody:
        'Leave your email to stay connected with Christ Heritage International, or reach us directly via phone or WhatsApp.',
      emailPlaceholder: 'Enter email address',
      subscribe: 'Subscribe',
      subscribedMessage: 'Thank you for joining the Christ Heritage community.',
      copyright: '© 2026 Christ Heritage International (CHI). All Rights Reserved.',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
    },
    photoSlot: {
      uploadButton: 'Upload Photo',
      replaceButton: 'Replace',
      removeButton: 'Remove',
      formatsHint: 'JPG, PNG, or WebP · Max 12 MB',
    },
  },
  fr: {
    nav: {
      home: 'Accueil',
      about: 'À propos',
      visionMission: 'Vision & Mission',
      funding: 'Financement',
      ministries: 'Partenariat',
      contact: 'Contact',
      donateNow: 'Faire un don',
    },
    hero: {
      eyebrow: 'CORPS DE FOI PENTECÔTISTE · CHI',
      titleLine1: 'Bienvenue à',
      titleAccent: 'Christ Heritage',
      titleLine3: 'International',
      subtitle:
        'Révéler Jésus-Christ, équiper le peuple de Dieu et croître en sagesse, en stature et en grâce devant Dieu et devant les hommes (Luc 2:52).',
      primaryCta: 'Soutenir notre mission',
      secondaryCta: 'Notre histoire',
      photoLabel: 'Photo de la congrégation',
      photoHint: 'Cliquez ou déposez une image pour ajouter votre photo principale',
    },
    heritage: {
      heading: 'Notre héritage et notre vocation',
      subheading: 'À propos de Christ Heritage International et du Visionnaire',
      paragraph1:
        "Christ Heritage International a été fondé par Dieu par son serviteur, le pasteur Sa'amo Shagbaor James. Par la grâce de Dieu, il a vécu l'expérience de Luc 2:52 — croissant en sagesse, en stature et en grâce devant Dieu et devant les hommes.",
      paragraph2:
        "Vivant 1 Corinthiens 2:12 et Éphésiens 4:7–8 à travers le ministère de Luc 2:52, le pasteur Sa'amo Shagbaor James a discerné ce qui était écrit concernant sa vie et sa piété dans Hébreux 10:7, où il reçut le nom, la vision, le but et la mission.",
      paragraph3:
        "Le père spirituel du Visionnaire est le pasteur John Wanda de la School of the Spirit Prophetic and Prayer Ministry, Wukari, Taraba State, Nigeria.",
      quote:
        '« Jusqu’à ce que nous soyons tous parvenus à l’unité de la foi et de la connaissance du Fils de Dieu, à l’état d’homme fait, à la mesure de la stature parfaite de Christ. » — Éphésiens 4:13',
      visionerLabel: 'VISIONNAIRE',
      visionerName: "Pasteur Sa'amo Shagbaor James",
      visionerMeta:
        'Ancrage biblique : Luc 2:52 · Hébreux 10:7 · 1 Corinthiens 2:12 · Éphésiens 4:7–8',
      spiritualFatherLabel: 'PÈRE SPIRITUEL',
      spiritualFatherName: 'Pasteur John Wanda',
      spiritualFatherMeta:
        'School of the Spirit Prophetic and Prayer Ministry, Wukari, Taraba State, Nigeria',
      photoLabel: 'Photo de la communauté',
      photoHint: 'Cliquez ou déposez une image pour ajouter la photo communautaire',
    },
    visionMission: {
      heading: 'Vision & Mission',
      subheading: 'Christ Heritage International (CHI) · Nos Écritures',
      visionTitle: 'NOTRE VISION',
      visionScriptures: '1 Corinthiens 2:12 · Éphésiens 4:7–8',
      visionStatement:
        'Montrer et refléter Jésus-Christ grâce au don spirituel reçu en héritage en Christ (1 Corinthiens 2:12).',
      visionBullets: [
        'Vivre comme Jésus-Christ par la grâce que Dieu nous accorde',
        'Marcher selon la mesure du don de Christ (Éphésiens 4:7–8)',
        'Préserver le don spirituel reçu en héritage en Christ',
      ],
      missionTitle: 'NOTRE MISSION',
      missionScriptures: 'Luc 2:52 · 1 Corinthiens 2:12 · Éphésiens 4:7–8 · Éphésiens 4:13',
      missionStatement:
        'Croître comme Jésus-Christ en sagesse, en stature et en grâce devant Dieu et les hommes (Luc 2:52), par le don spirituel et la vérité (1 Corinthiens 2:12, Éphésiens 4:7–8).',
      missionParagraph2:
        'En harmonie avec Luc 2:52, nous œuvrons jusqu’à ce que nous parvenions tous à l’unité de la foi et de la connaissance du Fils de Dieu, à la mesure de la stature parfaite de Christ (Éphésiens 4:13).',
      christlikeLabel: 'VIVRE COMME CHRIST · JACQUES 1:27',
      christlikeQuote:
        '« La religion pure et sans tache devant Dieu le Père consiste à visiter les orphelins et les veuves dans leurs afflictions, et à se préserver des souillures du monde. »',
    },
    gallery: {
      eyebrow: 'GALERIE DU MINISTÈRE',
      heading: 'Moments et communion',
      subheading:
        'Un espace dédié aux photographies de nos rassemblements, visites missionnaires et temps de communion.',
      emptyHint: 'Sélectionnez une photo pour l’agrandir ou la mettre à jour.',
    },
    partnership: {
      heading: 'Ce que nous faisons & Partenariat',
      subheading: 'Équiper le peuple de Dieu et édifier l’Église, corps de Christ',
      whatWeDoLabel: 'CE QUE NOUS FAISONS',
      whatWeDoBody:
        'Utiliser le don spirituel et la vérité (1 Corinthiens 2:12, Éphésiens 4:7–8) pour équiper le peuple de Dieu et édifier l’Église, corps de Christ.',
      whoTitle: 'Avec qui nous sommes partenaires',
      areasTitle: 'Domaines de partenariat',
      formTitle: 'Exprimez comment vous souhaitez être partenaire',
      formSubtitle:
        'Indiquez votre nom, adresse, numéro de téléphone et comment vous souhaitez participer.',
    },
    funding: {
      heading: 'Notre financement',
      subheading: 'Soutenu par Dieu selon Luc 2:52 et nos partenaires (Marc 16:15)',
      identityLead:
        'Christ Heritage International est un corps de foi pentecôtiste soutenu par Dieu à travers Luc 2:52 et les dons de ses partenaires, familles, amis, individus et églises engagés pour la Grande Commission (Marc 16:15).',
      donationsTitle: 'Dons et offrandes',
      donationsBody:
        'Soutien de nos partenaires, familles et amis engagés pour la Grande Commission.',
      donationsNote: 'Marc 16:15 · Zenith Bank, OPay & Moniepoint',
      partnershipsTitle: 'Partenariats de foi',
      partnershipsBody:
        'Individus, groupes étudiants, groupes de prière, entrepreneurs, professionnels et Églises.',
      partnershipsNote: 'Prières, formation et ressources',
      grantsTitle: 'Soutien matériel et missions',
      grantsBody:
        'Actions envers les orphelinats, veuves, zones rurales, démunis, écoles et fraternités.',
      grantsNote: 'Jacques 1:27 · Actions',
      financialPromiseLabel: 'VOTRE PARTENARIAT FINANCIER · APOCALYPSE 3:8',
      financialPromiseQuote:
        '« Votre partenariat n’est pas seulement financier : c’est un investissement éternel aux récompenses éternelles et physiques. »',
      bannerCta: 'Préciser comment être partenaire',
    },
    footer: {
      tagline:
        "Un corps de foi pentecôtiste fondé par le pasteur Sa'amo Shagbaor James, ancré dans Luc 2:52 et Éphésiens 4:13.",
      links: {
        about: 'À propos',
        visionMission: 'Vision & Mission',
        gallery: 'Galerie',
        funding: 'Financement',
        ministries: 'Partenariat',
        events: 'Actions',
        resources: 'Écritures',
      },
      newsletterTitle: 'Rejoignez notre communauté',
      newsletterBody:
        'Enregistrez votre e-mail localement ou contactez-nous directement par téléphone ou WhatsApp.',
      emailPlaceholder: 'Votre adresse e-mail',
      subscribe: 'S’inscrire',
      subscribedMessage: 'Merci d’avoir rejoint la communauté Christ Heritage.',
      copyright: '© 2026 Christ Heritage International (CHI). Tous droits réservés.',
      privacy: 'Confidentialité',
      terms: 'Conditions d’utilisation',
    },
    photoSlot: {
      uploadButton: 'Importer une photo',
      replaceButton: 'Remplacer',
      removeButton: 'Supprimer',
      formatsHint: 'JPG, PNG ou WebP · Max 12 Mo',
    },
  },
  es: {
    nav: {
      home: 'Inicio',
      about: 'Nosotros',
      visionMission: 'Visión y Misión',
      funding: 'Financiamiento',
      ministries: 'Alianzas',
      contact: 'Contacto',
      donateNow: 'Donar ahora',
    },
    hero: {
      eyebrow: 'CUERPO DE FE PENTECOSTAL · CHI',
      titleLine1: 'Bienvenidos a',
      titleAccent: 'Christ Heritage',
      titleLine3: 'International',
      subtitle:
        'Mostrando y reflejando a Jesucristo, equipando al pueblo de Dios y creciendo en sabiduría, estatura y gracia ante Dios y los hombres (Lucas 2:52).',
      primaryCta: 'Apoya nuestra misión',
      secondaryCta: 'Nuestra historia',
      photoLabel: 'Foto de la congregación',
      photoHint: 'Haz clic o arrastra una imagen para subir tu foto principal',
    },
    heritage: {
      heading: 'Nuestro legado y propósito',
      subheading: 'Acerca de Christ Heritage International y el Visionario',
      paragraph1:
        "Christ Heritage International fue fundado por Dios a través de su siervo, el pastor Sa'amo Shagbaor James, quien por la gracia de Dios caminó en Lucas 2:52.",
      paragraph2:
        "Viviendo 1 Corintios 2:12 y Efesios 4:7–8 mediante Lucas 2:52, comprendió lo escrito sobre su vida y piedad en Hebreos 10:7 y allí recibió el nombre, la visión, el propósito y la misión.",
      paragraph3:
        "El padre espiritual del Visionario es el pastor John Wanda de la School of the Spirit Prophetic and Prayer Ministry, Wukari, Taraba State, Nigeria.",
      quote:
        '“Hasta que todos lleguemos a la unidad de la fe y del conocimiento del Hijo de Dios, a un varón perfecto, a la medida de la estatura de la plenitud de Cristo.” — Efesios 4:13',
      visionerLabel: 'VISIONARIO',
      visionerName: "Pastor Sa'amo Shagbaor James",
      visionerMeta:
        'Ancla bíblica: Lucas 2:52 · Hebreos 10:7 · 1 Corintios 2:12 · Efesios 4:7–8',
      spiritualFatherLabel: 'PADRE ESPIRITUAL',
      spiritualFatherName: 'Pastor John Wanda',
      spiritualFatherMeta:
        'School of the Spirit Prophetic and Prayer Ministry, Wukari, Taraba State, Nigeria',
      photoLabel: 'Foto de la comunidad',
      photoHint: 'Haz clic o arrastra una imagen para subir la foto comunitaria',
    },
    visionMission: {
      heading: 'Visión y Misión',
      subheading: 'Christ Heritage International (CHI) · Escrituras rectoras',
      visionTitle: 'NUESTRA VISIÓN',
      visionScriptures: '1 Corintios 2:12 · Efesios 4:7–8',
      visionStatement:
        'Mostrar y reflejar a Jesucristo mediante el don espiritual recibido como herencia en Cristo (1 Corintios 2:12).',
      visionBullets: [
        'Vivir como Jesucristo con la gracia concedida por Dios',
        'Conforme a la medida del don de Cristo (Efesios 4:7–8)',
        'Preservando nuestra herencia espiritual en Cristo',
      ],
      missionTitle: 'NUESTRA MISIÓN',
      missionScriptures: 'Lucas 2:52 · 1 Corintios 2:12 · Efesios 4:7–8 · Efesios 4:13',
      missionStatement:
        'Crecer como Jesucristo en sabiduría, estatura y gracia ante Dios y los hombres (Lucas 2:52), mediante el don espiritual y la verdad (1 Corintios 2:12, Efesios 4:7–8).',
      missionParagraph2:
        'En alineación con Lucas 2:52, avanzamos hasta que todos lleguemos a la unidad de la fe y del conocimiento del Hijo de Dios, a la medida de la estatura de la plenitud de Cristo (Efesios 4:13).',
      christlikeLabel: 'VIVIR COMO CRISTO · SANTIAGO 1:27',
      christlikeQuote:
        '“La religión pura y sin mácula delante de Dios el Padre es cuidar a los huérfanos y a las viudas en sus tribulaciones y guardarse sin mancha del mundo.”',
    },
    gallery: {
      eyebrow: 'GALERÍA DEL MINISTERIO',
      heading: 'Momentos y comunión',
      subheading:
        'Un espacio dedicado a las fotografías de nuestras reuniones de adoración, alcances y vida en comunidad.',
      emptyHint: 'Seleccione una imagen para ampliarla o actualizarla.',
    },
    partnership: {
      heading: 'Lo que hacemos y Alianzas',
      subheading: 'Equipando al pueblo de Dios para edificar la iglesia, el cuerpo de Cristo',
      whatWeDoLabel: 'LO QUE HACEMOS',
      whatWeDoBody:
        'Usar el don espiritual y la verdad (1 Corintios 2:12, Efesios 4:7–8) para equipar al pueblo de Dios y edificar el cuerpo de Cristo.',
      whoTitle: 'Con quiénes nos asociamos',
      areasTitle: 'Áreas de alianza',
      formTitle: 'Exprese cómo desea asociarse',
      formSubtitle:
        'Comparta su nombre, dirección, número telefónico y cómo desea colaborar.',
    },
    funding: {
      heading: 'Cómo nos financiamos',
      subheading: 'Sostenidos por Dios mediante Lucas 2:52 y socios fieles (Marcos 16:15)',
      identityLead:
        'Christ Heritage International es un cuerpo de fe pentecostal sostenido por Dios mediante Lucas 2:52 y las ofrendas de socios, familia, amigos, individuos e iglesias comprometidos con la Gran Comisión (Marcos 16:15).',
      donationsTitle: 'Ofrendas y donaciones',
      donationsBody:
        'Apoyo de socios, familiares y amigos comprometidos con la Gran Comisión.',
      donationsNote: 'Marcos 16:15 · Zenith Bank, OPay & Moniepoint',
      partnershipsTitle: 'Alianzas de fe',
      partnershipsBody:
        'Individuos, fraternidades estudiantiles, grupos de oración, empresarios, profesionales e iglesias.',
      partnershipsNote: 'Oración, formación y recursos',
      grantsTitle: 'Apoyo material y misiones',
      grantsBody:
        'Orfanatos, viudas, zonas rurales, necesitados, escuelas y congregaciones.',
      grantsNote: 'Santiago 1:27 · Alcances',
      financialPromiseLabel: 'SU ALIANZA FINANCIERA · APOCALIPSIS 3:8',
      financialPromiseQuote:
        '“Su alianza, no solo financiera, es una inversión eterna con recompensas eternas y físicas.”',
      bannerCta: 'Especificar cómo asociarse',
    },
    footer: {
      tagline:
        "Un cuerpo de fe pentecostal fundado a través del pastor Sa'amo Shagbaor James, arraigado en Lucas 2:52 y Efesios 4:13.",
      links: {
        about: 'Nosotros',
        visionMission: 'Visión y Misión',
        gallery: 'Galería',
        funding: 'Financiamiento',
        ministries: 'Alianzas',
        events: 'Alcances',
        resources: 'Escrituras',
      },
      newsletterTitle: 'Únete a nuestra comunidad',
      newsletterBody:
        'Guarda tu correo en este dispositivo o contáctanos por teléfono o WhatsApp.',
      emailPlaceholder: 'Correo electrónico',
      subscribe: 'Suscribirse',
      subscribedMessage: 'Gracias por unirte a la comunidad Christ Heritage.',
      copyright: '© 2026 Christ Heritage International (CHI). Todos los derechos reservados.',
      privacy: 'Política de privacidad',
      terms: 'Términos de servicio',
    },
    photoSlot: {
      uploadButton: 'Subir foto',
      replaceButton: 'Reemplazar',
      removeButton: 'Quitar',
      formatsHint: 'JPG, PNG o WebP · Máx. 12 MB',
    },
  },
  pt: {
    nav: {
      home: 'Início',
      about: 'Sobre nós',
      visionMission: 'Visão e Missão',
      funding: 'Financiamento',
      ministries: 'Parcerias',
      contact: 'Contato',
      donateNow: 'Doar agora',
    },
    hero: {
      eyebrow: 'CORPO DE FÉ PENTECOSTAL · CHI',
      titleLine1: 'Bem-vindo à',
      titleAccent: 'Christ Heritage',
      titleLine3: 'International',
      subtitle:
        'Mostrando e refletindo Jesus Cristo, equipando o povo de Deus e crescendo em sabedoria, estatura e graça diante de Deus e dos homens (Lucas 2:52).',
      primaryCta: 'Apoie nossa missão',
      secondaryCta: 'Nossa história',
      photoLabel: 'Foto da congregação',
      photoHint: 'Clique ou arraste uma imagem para enviar sua foto principal',
    },
    heritage: {
      heading: 'Nossa herança e propósito',
      subheading: 'Sobre a Christ Heritage International e o Visionário',
      paragraph1:
        "A Christ Heritage International foi fundada por Deus por meio de seu servo, o pastor Sa'amo Shagbaor James, vivendo o padrão de Lucas 2:52.",
      paragraph2:
        "Vivendo 1 Coríntios 2:12 e Efésios 4:7–8 através de Lucas 2:52, ele discerniu o que estava escrito sobre sua vida e piedade em Hebreus 10:7 e recebeu o nome, a visão, o propósito e a missão.",
      paragraph3:
        "O pai espiritual do Visionário é o pastor John Wanda, da School of the Spirit Prophetic and Prayer Ministry, Wukari, Taraba State, Nigeria.",
      quote:
        '“Até que todos cheguemos à unidade da fé e ao conhecimento do Filho de Deus, a homem perfeito, à medida da estatura completa de Cristo.” — Efésios 4:13',
      visionerLabel: 'VISIONÁRIO',
      visionerName: "Pastor Sa'amo Shagbaor James",
      visionerMeta:
        'Âncora bíblica: Lucas 2:52 · Hebreus 10:7 · 1 Coríntios 2:12 · Efésios 4:7–8',
      spiritualFatherLabel: 'PAI ESPIRITUAL',
      spiritualFatherName: 'Pastor John Wanda',
      spiritualFatherMeta:
        'School of the Spirit Prophetic and Prayer Ministry, Wukari, Taraba State, Nigeria',
      photoLabel: 'Foto da comunidade',
      photoHint: 'Clique ou arraste uma imagem para enviar a foto comunitária',
    },
    visionMission: {
      heading: 'Visão e Missão',
      subheading: 'Christ Heritage International (CHI) · Escrituras orientadoras',
      visionTitle: 'NOSSA VISÃO',
      visionScriptures: '1 Coríntios 2:12 · Efésios 4:7–8',
      visionStatement:
        'Mostrar e refletir Jesus Cristo com a ajuda do dom espiritual recebido como herança em Cristo (1 Coríntios 2:12).',
      visionBullets: [
        'Viver como Jesus Cristo pela graça concedida por Deus',
        'Segundo a medida do dom de Cristo (Efésios 4:7–8)',
        'Preservando nossa herança espiritual em Cristo',
      ],
      missionTitle: 'NOSSA MISSÃO',
      missionScriptures: 'Lucas 2:52 · 1 Coríntios 2:12 · Efésios 4:7–8 · Efésios 4:13',
      missionStatement:
        'Crescer como Jesus Cristo em sabedoria, estatura e graça diante de Deus e dos homens (Lucas 2:52), pelo dom espiritual e pela verdade (1 Coríntios 2:12, Efésios 4:7–8).',
      missionParagraph2:
        'Em alinhamento com Lucas 2:52, caminhamos até que todos cheguemos à unidade da fé e ao conhecimento do Filho de Deus, à medida da estatura completa de Cristo (Efésios 4:13).',
      christlikeLabel: 'VIVER COMO CRISTO · TIAGO 1:27',
      christlikeQuote:
        '“A religião pura e imaculada diante de Deus Pai é cuidar dos órfãos e das viúvas nas suas tribulações e guardar-se da corrupção do mundo.”',
    },
    gallery: {
      eyebrow: 'GALERIA DO MINISTÉRIO',
      heading: 'Momentos e comunhão',
      subheading:
        'Um espaço dedicado às fotografias dos nossos cultos, ações missionárias e comunhão.',
      emptyHint: 'Selecione uma imagem para ampliar ou atualizar.',
    },
    partnership: {
      heading: 'O que fazemos e Parcerias',
      subheading: 'Equipando o povo de Deus para edificar a igreja, corpo de Cristo',
      whatWeDoLabel: 'O QUE FAZEMOS',
      whatWeDoBody:
        'Usar o dom espiritual e a verdade (1 Coríntios 2:12, Efésios 4:7–8) para equipar o povo de Deus e edificar o corpo de Cristo.',
      whoTitle: 'Com quem fazemos parceria',
      areasTitle: 'Áreas de parceria',
      formTitle: 'Expresse como deseja ser parceiro',
      formSubtitle:
        'Informe seu nome, endereço, telefone e como deseja contribuir.',
    },
    funding: {
      heading: 'Como somos financiados',
      subheading: 'Sustentados por Deus por meio de Lucas 2:52 e parceiros (Marcos 16:15)',
      identityLead:
        'A Christ Heritage International é um corpo de fé pentecostal sustentado por Deus através de Lucas 2:52 e das ofertas de parceiros, famílias, amigos, indivíduos e igrejas comprometidos com a Grande Comissão (Marcos 16:15).',
      donationsTitle: 'Ofertas e doações',
      donationsBody:
        'Apoio de parceiros, famílias e amigos com zelo pela Grande Comissão.',
      donationsNote: 'Marcos 16:15 · Zenith Bank, OPay & Moniepoint',
      partnershipsTitle: 'Parcerias de fé',
      partnershipsBody:
        'Indivíduos, grupos estudantis, grupos de oração, empresários, profissionais e igrejas.',
      partnershipsNote: 'Oração, treinamento e recursos',
      grantsTitle: 'Apoio material e missões',
      grantsBody:
        'Orfanatos, viúvas, áreas rurais, menos favorecidos, escolas e comunhões.',
      grantsNote: 'Tiago 1:27 · Ações',
      financialPromiseLabel: 'SUA PARCERIA FINANCEIRA · APOCALIPSE 3:8',
      financialPromiseQuote:
        '“Sua parceria não é apenas financeira: é um investimento eterno com recompensas eternas e físicas.”',
      bannerCta: 'Especificar como ser parceiro',
    },
    footer: {
      tagline:
        "Um corpo de fé pentecostal fundado por meio do pastor Sa'amo Shagbaor James, firmado em Lucas 2:52 e Efésios 4:13.",
      links: {
        about: 'Sobre nós',
        visionMission: 'Visão e Missão',
        gallery: 'Galeria',
        funding: 'Financiamento',
        ministries: 'Parcerias',
        events: 'Ações',
        resources: 'Escrituras',
      },
      newsletterTitle: 'Junte-se à nossa comunidade',
      newsletterBody:
        'Salve seu e-mail neste dispositivo ou fale conosco por telefone ou WhatsApp.',
      emailPlaceholder: 'Digite seu e-mail',
      subscribe: 'Inscrever-se',
      subscribedMessage: 'Obrigado por se juntar à comunidade Christ Heritage.',
      copyright: '© 2026 Christ Heritage International (CHI). Todos os direitos reservados.',
      privacy: 'Privacidade',
      terms: 'Termos de uso',
    },
    photoSlot: {
      uploadButton: 'Enviar foto',
      replaceButton: 'Substituir',
      removeButton: 'Remover',
      formatsHint: 'JPG, PNG ou WebP · Máx. 12 MB',
    },
  },
};

export function getCopy(locale: SupportedLocale): SiteCopy {
  return COPY_BY_LOCALE[locale] ?? COPY_BY_LOCALE.en;
}
