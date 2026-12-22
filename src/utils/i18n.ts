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
    photoLabel: string;
    photoHint: string;
  };
  visionMission: {
    heading: string;
    subheading: string;
    visionTitle: string;
    visionStatement: string;
    visionBullets: [string, string, string];
    missionTitle: string;
    missionStatement: string;
    missionBullets: [string, string, string];
  };
  funding: {
    heading: string;
    subheading: string;
    donationsTitle: string;
    donationsBody: string;
    donationsNote: string;
    partnershipsTitle: string;
    partnershipsBody: string;
    partnershipsNote: string;
    grantsTitle: string;
    grantsBody: string;
    grantsNote: string;
    bannerText: string;
    bannerCta: string;
  };
  footer: {
    tagline: string;
    links: {
      about: string;
      visionMission: string;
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
      funding: 'How We Get Funded',
      ministries: 'Ministries',
      contact: 'Contact',
      donateNow: 'Donate Now',
    },
    hero: {
      eyebrow: 'ESTABLISHED IN FAITH · REACHING THE WORLD',
      titleLine1: 'Welcoming You to',
      titleAccent: 'Christ Heritage',
      titleLine3: 'International',
      subtitle:
        'Empowering communities, nurturing faith, and preserving our global spiritual heritage.',
      primaryCta: 'Support Our Mission',
      secondaryCta: 'Learn Our History',
      photoLabel: 'Congregation & Sanctuary Photo',
      photoHint: 'Click or drag and drop to upload your hero photograph',
    },
    heritage: {
      heading: 'Our Heritage & Purpose',
      subheading: 'A legacy of faith, discipleship, and global service.',
      paragraph1:
        'Christ Heritage International unites believers and communities across borders through sound biblical teaching, compassionate service, and steadfast fellowship. From local congregations to international mission hubs, our purpose remains anchored in Christ and dedicated to the renewal of families and neighborhoods.',
      paragraph2:
        'Our theological foundation brings together timeless scriptural conviction and practical ministry training. We walk alongside pastors, mentors, and lay leaders to cultivate resilient communities equipped to serve with humility, integrity, and hope.',
      paragraph3:
        'As our global fellowship continues to grow, every gathering and outreach initiative reflects a shared commitment to stewardship—honoring the faith entrusted to us while preparing the next generation for lasting spiritual impact.',
      quote:
        '“Building a global community, rooted in Christ, touching lives across nations.”',
      photoLabel: 'Heritage & Community Photo',
      photoHint: 'Click or drag and drop to upload your community photograph',
    },
    visionMission: {
      heading: 'Vision & Mission',
      subheading: 'Our guiding principles and purposeful direction',
      visionTitle: 'OUR VISION',
      visionStatement:
        'To see a worldwide community anchored in faith where people of all nations experience spiritual growth, unity, and holistic renewal.',
      visionBullets: [
        'Faith-anchored congregations across every region',
        'Community engagement fostering unity and compassion',
        'Generational discipleship and enduring spiritual fruit',
      ],
      missionTitle: 'OUR MISSION',
      missionStatement:
        'To preserve spiritual heritage, equip global leaders, and extend compassionate outreach through sound discipleship and community programs.',
      missionBullets: [
        'Sound biblical teaching and heritage preservation',
        'Leadership training for pastors, youth, and mentors',
        'Practical relief, education, and community outreach',
      ],
    },
    funding: {
      heading: 'How We Get Funded',
      subheading: 'Transparent stewardship fueling sustainable global impact',
      donationsTitle: 'Donations',
      donationsBody:
        'Individual and recurring contributions that sustain worship gatherings, discipleship resources, and urgent community care worldwide.',
      donationsNote: 'Transparent stewardship',
      partnershipsTitle: 'Partnerships',
      partnershipsBody:
        'Churches, ministries, and community organizations joining in strategic collaboration for shared regional outreach and leadership support.',
      partnershipsNote: 'Shared accountability & goals',
      grantsTitle: 'Grants',
      grantsBody:
        'Charitable grants, trusts, and philanthropic foundations funding educational initiatives, pastoral training, and humanitarian relief.',
      grantsNote: 'Audited impact reporting',
      bannerText: 'Partner With Us Today — Support Our Global Mission',
      bannerCta: 'Become a Partner',
    },
    footer: {
      tagline:
        'Empowering communities, nurturing faith, and preserving our global spiritual heritage.',
      links: {
        about: 'About Us',
        visionMission: 'Vision & Mission',
        funding: 'How We Get Funded',
        ministries: 'Ministries',
        events: 'Events',
        resources: 'Resources',
      },
      newsletterTitle: 'Join Our Community',
      newsletterBody:
        'Sign up to receive ministry updates, prayer letters, and upcoming event news.',
      emailPlaceholder: 'Enter email address',
      subscribe: 'Subscribe',
      subscribedMessage: 'Thank you for joining the Christ Heritage community.',
      copyright: '© 2026 Christ Heritage International. All Rights Reserved.',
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
      ministries: 'Ministères',
      contact: 'Contact',
      donateNow: 'Faire un don',
    },
    hero: {
      eyebrow: 'FONDÉ DANS LA FOI · AU SERVICE DU MONDE',
      titleLine1: 'Bienvenue à',
      titleAccent: 'Christ Heritage',
      titleLine3: 'International',
      subtitle:
        'Fortifier les communautés, nourrir la foi et préserver notre héritage spirituel mondial.',
      primaryCta: 'Soutenir notre mission',
      secondaryCta: 'Notre histoire',
      photoLabel: 'Photo de la congrégation',
      photoHint: 'Cliquez ou déposez une image pour ajouter votre photo principale',
    },
    heritage: {
      heading: 'Notre héritage et notre vocation',
      subheading: 'Un héritage de foi, de discipulat et de service mondial.',
      paragraph1:
        'Christ Heritage International rassemble des croyants et des communautés au-delà des frontières grâce à un enseignement biblique solide, un service compatissant et une communion fraternelle constante.',
      paragraph2:
        'Notre fondement théologique unit une conviction biblique intemporelle et une formation pratique au ministère pour équiper pasteurs, mentors et responsables locaux.',
      paragraph3:
        'Alors que notre réseau mondial grandit, chaque initiative reflète notre engagement envers une intendance transparente et la transmission d’une foi vivante.',
      quote:
        '« Bâtir une communauté mondiale, enracinée en Christ, touchant des vies parmi les nations. »',
      photoLabel: 'Photo de la communauté',
      photoHint: 'Cliquez ou déposez une image pour ajouter la photo communautaire',
    },
    visionMission: {
      heading: 'Vision & Mission',
      subheading: 'Nos principes directeurs et notre orientation',
      visionTitle: 'NOTRE VISION',
      visionStatement:
        'Voir une communauté mondiale ancrée dans la foi où des peuples de toutes nations vivent croissance spirituelle, unité et renouveau.',
      visionBullets: [
        'Des congrégations ancrées dans la foi partout dans le monde',
        'Un engagement communautaire porteur d’unité et de compassion',
        'Un discipulat générationnel et un fruit spirituel durable',
      ],
      missionTitle: 'NOTRE MISSION',
      missionStatement:
        'Préserver l’héritage spirituel, former des responsables mondiaux et étendre l’action humanitaire par le discipulat.',
      missionBullets: [
        'Enseignement biblique fidèle et préservation de l’héritage',
        'Formation de pasteurs, jeunes et mentors',
        'Secours pratique, éducation et rayonnement local',
      ],
    },
    funding: {
      heading: 'Notre financement',
      subheading: 'Une intendance transparente au service d’un impact durable',
      donationsTitle: 'Dons',
      donationsBody:
        'Contributions individuelles et régulières soutenant les rassemblements, le discipulat et l’entraide urgente.',
      donationsNote: 'Intendance transparente',
      partnershipsTitle: 'Partenariats',
      partnershipsBody:
        'Églises, ministères et organisations collaborant stratégiquement pour des actions régionales communes.',
      partnershipsNote: 'Objectifs et suivi partagés',
      grantsTitle: 'Subventions',
      grantsBody:
        'Subventions caritatives et fondations finançant l’éducation, la formation pastorale et l’aide humanitaire.',
      grantsNote: 'Rapports d’impact vérifiés',
      bannerText: 'Devenez partenaire — Soutenez notre mission mondiale',
      bannerCta: 'Devenir partenaire',
    },
    footer: {
      tagline:
        'Fortifier les communautés, nourrir la foi et préserver notre héritage spirituel mondial.',
      links: {
        about: 'À propos',
        visionMission: 'Vision & Mission',
        funding: 'Financement',
        ministries: 'Ministères',
        events: 'Événements',
        resources: 'Ressources',
      },
      newsletterTitle: 'Rejoignez notre communauté',
      newsletterBody:
        'Recevez nos nouvelles de mission, lettres de prière et prochains événements.',
      emailPlaceholder: 'Votre adresse e-mail',
      subscribe: 'S’inscrire',
      subscribedMessage: 'Merci d’avoir rejoint la communauté Christ Heritage.',
      copyright: '© 2026 Christ Heritage International. Tous droits réservés.',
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
      ministries: 'Ministerios',
      contact: 'Contacto',
      donateNow: 'Donar ahora',
    },
    hero: {
      eyebrow: 'ESTABLECIDOS EN LA FE · ALCANZANDO AL MUNDO',
      titleLine1: 'Bienvenidos a',
      titleAccent: 'Christ Heritage',
      titleLine3: 'International',
      subtitle:
        'Fortaleciendo comunidades, nutriendo la fe y preservando nuestro legado espiritual global.',
      primaryCta: 'Apoya nuestra misión',
      secondaryCta: 'Nuestra historia',
      photoLabel: 'Foto de la congregación',
      photoHint: 'Haz clic o arrastra una imagen para subir tu foto principal',
    },
    heritage: {
      heading: 'Nuestro legado y propósito',
      subheading: 'Un legado de fe, discipulado y servicio global.',
      paragraph1:
        'Christ Heritage International une a creyentes y comunidades de distintas naciones mediante una enseñanza bíblica sólida, servicio compasivo y comunión constante.',
      paragraph2:
        'Nuestro fundamento teológico une convicciones bíblicas perdurables con capacitación práctica para preparar pastores, mentores y líderes comprometidos.',
      paragraph3:
        'A medida que nuestra familia global crece, cada iniciativa refleja un compromiso con la mayordomía fiel y la formación de la próxima generación.',
      quote:
        '“Edificando una comunidad global, arraigada en Cristo, tocando vidas entre las naciones.”',
      photoLabel: 'Foto de la comunidad',
      photoHint: 'Haz clic o arrastra una imagen para subir la foto comunitaria',
    },
    visionMission: {
      heading: 'Visión y Misión',
      subheading: 'Nuestros principios rectores y dirección con propósito',
      visionTitle: 'NUESTRA VISIÓN',
      visionStatement:
        'Ver una comunidad mundial anclada en la fe donde personas de todas las naciones experimenten crecimiento espiritual, unidad y renovación.',
      visionBullets: [
        'Congregaciones firmes en la fe en cada región',
        'Compromiso comunitario que fomenta unidad y compasión',
        'Discipulado generacional y fruto espiritual duradero',
      ],
      missionTitle: 'NUESTRA MISIÓN',
      missionStatement:
        'Preservar el legado espiritual, equipar líderes globales y extender ayuda compasiva mediante discipulado y programas comunitarios.',
      missionBullets: [
        'Enseñanza bíblica sólida y preservación del legado',
        'Capacitación para pastores, jóvenes y mentores',
        'Alivio práctico, educación y alcance comunitario',
      ],
    },
    funding: {
      heading: 'Cómo nos financiamos',
      subheading: 'Mayordomía transparente para un impacto global sostenible',
      donationsTitle: 'Donaciones',
      donationsBody:
        'Contribuciones individuales y recurrentes que sostienen reuniones, discipulado y apoyo urgente.',
      donationsNote: 'Mayordomía transparente',
      partnershipsTitle: 'Alianzas',
      partnershipsBody:
        'Iglesias, ministerios y organizaciones colaborando estratégicamente en proyectos regionales.',
      partnershipsNote: 'Metas y rendición compartidas',
      grantsTitle: 'Subvenciones',
      grantsBody:
        'Subvenciones benéficas y fundaciones que financian educación, formación pastoral y ayuda humanitaria.',
      grantsNote: 'Informes de impacto auditados',
      bannerText: 'Asóciate con nosotros hoy — Apoya nuestra misión global',
      bannerCta: 'Ser socio',
    },
    footer: {
      tagline:
        'Fortaleciendo comunidades, nutriendo la fe y preservando nuestro legado espiritual global.',
      links: {
        about: 'Nosotros',
        visionMission: 'Visión y Misión',
        funding: 'Financiamiento',
        ministries: 'Ministerios',
        events: 'Eventos',
        resources: 'Recursos',
      },
      newsletterTitle: 'Únete a nuestra comunidad',
      newsletterBody:
        'Suscríbete para recibir actualizaciones del ministerio, motivos de oración y eventos.',
      emailPlaceholder: 'Correo electrónico',
      subscribe: 'Suscribirse',
      subscribedMessage: 'Gracias por unirte a la comunidad Christ Heritage.',
      copyright: '© 2026 Christ Heritage International. Todos los derechos reservados.',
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
      ministries: 'Ministérios',
      contact: 'Contato',
      donateNow: 'Doar agora',
    },
    hero: {
      eyebrow: 'FIRMES NA FÉ · ALCANÇANDO O MUNDO',
      titleLine1: 'Bem-vindo à',
      titleAccent: 'Christ Heritage',
      titleLine3: 'International',
      subtitle:
        'Fortalecendo comunidades, nutrindo a fé e preservando nossa herança espiritual global.',
      primaryCta: 'Apoie nossa missão',
      secondaryCta: 'Nossa história',
      photoLabel: 'Foto da congregação',
      photoHint: 'Clique ou arraste uma imagem para enviar sua foto principal',
    },
    heritage: {
      heading: 'Nossa herança e propósito',
      subheading: 'Um legado de fé, discipulado e serviço global.',
      paragraph1:
        'A Christ Heritage International une comunidades em diversas nações por meio do ensino bíblico fiel, serviço compassivo e comunhão verdadeira.',
      paragraph2:
        'Nosso fundamento teológico une convicções bíblicas duradouras e preparo prático para formar pastores, mentores e líderes servidores.',
      paragraph3:
        'À medida que nossa comunidade global cresce, cada iniciativa reflete nosso compromisso com a mordomia íntegra e o futuro da fé.',
      quote:
        '“Edificando uma comunidade global, enraizada em Cristo, transformando vidas entre as nações.”',
      photoLabel: 'Foto da comunidade',
      photoHint: 'Clique ou arraste uma imagem para enviar a foto comunitária',
    },
    visionMission: {
      heading: 'Visão e Missão',
      subheading: 'Nossos princípios orientadores e direção com propósito',
      visionTitle: 'NOSSA VISÃO',
      visionStatement:
        'Ver uma comunidade mundial firmada na fé onde pessoas de todas as nações vivenciem crescimento espiritual, unidade e renovação.',
      visionBullets: [
        'Congregações firmadas na fé em todas as regiões',
        'Engajamento comunitário com unidade e compaixão',
        'Discipulado geracional e fruto espiritual duradouro',
      ],
      missionTitle: 'NOSSA MISSÃO',
      missionStatement:
        'Preservar a herança espiritual, capacitar líderes globais e estender ajuda compassiva por meio do discipulado.',
      missionBullets: [
        'Ensino bíblico sólido e preservação da herança',
        'Treinamento de pastores, jovens e mentores',
        'Assistência prática, educação e ação social',
      ],
    },
    funding: {
      heading: 'Como somos financiados',
      subheading: 'Mordomia transparente gerando impacto global sustentável',
      donationsTitle: 'Doações',
      donationsBody:
        'Contribuições individuais e recorrentes que sustentam cultos, discipulado e cuidado comunitário.',
      donationsNote: 'Mordomia transparente',
      partnershipsTitle: 'Parcerias',
      partnershipsBody:
        'Igrejas, ministérios e organizações unindo esforços em projetos regionais estratégicos.',
      partnershipsNote: 'Metas e transparência mútuas',
      grantsTitle: 'Subsídios',
      grantsBody:
        'Apoios filantrópicos e fundações financiando educação, formação pastoral e ação humanitária.',
      grantsNote: 'Relatórios de impacto auditados',
      bannerText: 'Torne-se parceiro hoje — Apoie nossa missão global',
      bannerCta: 'Ser parceiro',
    },
    footer: {
      tagline:
        'Fortalecendo comunidades, nutrindo a fé e preservando nossa herança espiritual global.',
      links: {
        about: 'Sobre nós',
        visionMission: 'Visão e Missão',
        funding: 'Financiamento',
        ministries: 'Ministérios',
        events: 'Eventos',
        resources: 'Recursos',
      },
      newsletterTitle: 'Junte-se à nossa comunidade',
      newsletterBody:
        'Inscreva-se para receber notícias do ministério, pedidos de oração e eventos.',
      emailPlaceholder: 'Digite seu e-mail',
      subscribe: 'Inscrever-se',
      subscribedMessage: 'Obrigado por se juntar à comunidade Christ Heritage.',
      copyright: '© 2026 Christ Heritage International. Todos os direitos reservados.',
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
