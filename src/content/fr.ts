import type { LangContent } from "./types";

const how4 = (a: [string, string][]) => ({
  steps: a.map(([title, text]) => ({ title, text })),
});

const fr: LangContent = {
  nav: {
    home: "Accueil",
    proposal: "Demande en mariage",
    elopement: "Mariage intimiste",
    wedding: "Mariage",
    blog: "Blog",
  },
  ui: {
    brandTag: "Demandes · Mariages intimistes · Mariages",
    inquire: "Nous écrire",
    explore: "Découvrir",
    discover: "Découvrir",
    eyebrowAbout: "À propos",
    eyebrowCommitment: "Notre Engagement",
    eyebrowFeatured: "Réalisations Signature",
    eyebrowHow: "Comment ça fonctionne",
    eyebrowTestimonials: "Témoignages Clients",
    step: "Étape",
    form: {
      name: "Vos prénoms",
      email: "Adresse e-mail",
      date: "Date souhaitée",
      type: "Je rêve de",
      types: ["Une demande en mariage", "Un mariage intimiste", "Un mariage de luxe", "Quelque chose de sur mesure"],
      message: "Racontez-nous votre histoire et votre vision",
      send: "Partager votre vision",
      thanks: "Merci",
      thanksText: "Votre message est en route. Nous vous répondrons très bientôt pour commencer à imaginer votre expérience.",
    },
    footerText: "Demandes en mariage, mariages intimistes et mariages de luxe à Marrakech et au Maroc.",
    footerRights: "Tous droits réservés.",
    readMore: "Lire l'article",
    readLess: "Fermer",
    languageLabel: "Langue",
    menu: "Menu",
  },
  pages: {
    home: {
      hero: {
        title: "Tout ce qu'il vous faut pour une célébration inoubliable à Marrakech",
        paras: [
          "Des demandes en mariage romantiques aux elopements intimistes, en passant par les mariages de destination haut de gamme, nous prenons soin de chaque détail afin de créer des expériences élégantes, émotionnelles et parfaitement orchestrées à Marrakech.",
          "Recherche de lieux, scénographie, photographie, décoration, logistique, expérience invités et coordination complète — chaque élément est soigneusement pensé autour de votre vision pour rendre chaque instant véritablement inoubliable.",
        ],
      },
      stats: [
        { n: "200+", label: "Expériences romantiques organisées" },
        { n: "11", label: "Années d'expertise" },
        { n: "30+", label: "Pays de destination" },
        { n: "100%", label: "Satisfaction clients" },
      ],
      about: {
        title: "Qui se cache derrière Marrakech Proposal ?",
        paras: [
          "Je suis Erica, wedding & proposal planner de luxe basée à Marrakech, passionnée par la création d'expériences élégantes et inoubliables inspirées par la beauté du Maroc.",
          "Avec plus de 10 ans d'expérience dans l'univers de l'événementiel haut de gamme, je me spécialise dans les demandes en mariage, elopements et célébrations intimistes conçus autour de la vision de chaque couple. Du désert d'Agafay aux riads privés et rooftops exclusifs, chaque détail est soigneusement imaginé pour créer des moments authentiques, émotionnels et intemporels.",
          "Avec mon équipe, nous combinons créativité, organisation et sens du détail afin de transformer chaque occasion spéciale en une expérience véritablement mémorable.",
        ],
      },
      commitment: {
        title: "La promesse Marrakech Romance",
        items: [
          { icon: "✦", title: "Expériences sur mesure", text: "Chaque demande en mariage, elopement ou mariage est imaginé autour de votre histoire, de votre vision et de l'atmosphère que vous souhaitez créer." },
          { icon: "◈", title: "Des lieux d'exception à Marrakech", text: "Des couchers de soleil dans le désert d'Agafay aux riads de luxe, rooftops, villas privées et palais, nous sélectionnons le cadre parfait pour chaque célébration." },
          { icon: "◎", title: "Organisation & coordination sans stress", text: "De la logistique au design, de l'expérience invités à l'exécution complète, chaque détail est géré avec précision et élégance." },
          { icon: "❋", title: "Émotion, élégance & authenticité", text: "Des célébrations raffinées inspirées par la beauté marocaine, l'intimité, l'hospitalité et des souvenirs inoubliables." },
        ],
      },
      featured: {
        title: "Célébrations romantiques à Marrakech & au Maroc",
        intro: "Du premier “oui” jusqu'au jour du mariage, nous créons des expériences inoubliables pour les couples qui souhaitent vivre une histoire d'amour élégante, personnelle et profondément mémorable.",
        items: [
          { title: "Demandes en mariage de luxe", tag: "Des moments magiques imaginés autour de votre histoire d'amour", text: "Des mises en scène romantiques dans le désert d'Agafay aux rooftops privés, riads exclusifs, expériences au bord de la piscine, vols en montgolfière et concepts sur mesure, nous créons des demandes en mariage à Marrakech à la fois intimes, émotionnelles et intemporelles." },
          { title: "Elopements intimistes", tag: "Une célébration authentique à deux — ou entourés de vos proches les plus proches", text: "Pour les couples rêvant d'une escapade romantique, nous concevons des elopements intimistes à Marrakech et au Maroc avec lieux d'exception, décoration raffinée, photographie, dîners privés et coordination complète du début à la fin." },
          { title: "Mariages de destination", tag: "Des expériences de mariage multi-jours dans les plus beaux décors du Maroc", text: "Des riads de luxe aux villas privées, palais, jardins, camps dans le désert et week-ends de mariage complets, nous organisons des mariages de destination à Marrakech mêlant élégance, culture, hospitalité et exécution irréprochable." },
        ],
      },
      beyond: {
        title: "Au-delà de la célébration",
        intro: "Demandes en mariage de luxe, elopements intimistes, mariages de destination et dîners romantiques — chaque expérience est soigneusement imaginée pour créer des souvenirs inoubliables à Marrakech.",
        items: [],
      },
      how: {
        title: "Mariages, Elopements & Demandes en mariage à Marrakech",
        ...how4([
          ["La Consultation", "Nous commençons par comprendre votre vision, votre histoire, vos attentes et l'atmosphère souhaitée afin de créer une expérience personnelle et significative."],
          ["La Planification Créative", "Notre équipe imagine et coordonne chaque aspect de votre événement — lieux, décoration, prestataires, logistique, expérience invités et déroulement — avec élégance et attention au détail."],
          ["La Confirmation", "Les dates et lieux sont réservés une fois l'acompte reçu. Tous les détails d'organisation et les échéanciers de paiement sont ensuite confirmés de manière claire et professionnelle."],
          ["L'Expérience", "Qu'il s'agisse d'une demande en mariage, d'un elopement intimiste ou d'un mariage de luxe, nous gérons toute l'organisation en coulisses afin que vous puissiez profiter pleinement de chaque moment inoubliable à Marrakech."],
        ]),
      },
      testimonials: {
        title: "Des histoires d'amour sublimées avec élégance",
        items: [
          { text: "Du premier échange jusqu'à la célébration finale, l'équipe a rendu toute l'expérience fluide et incroyablement spéciale. Leur créativité, leur organisation et leur attention aux détails sont exceptionnelles.", author: "Sarah & Karim" },
          { text: "Nos invités parlent encore aujourd'hui de cette expérience incroyable. Chaque événement, chaque dîner, chaque instant était magnifiquement pensé et parfaitement coordonné.", author: "Priya & Arjun" },
          { text: "Qu'il s'agisse de la demande en mariage, de l'organisation de notre elopement ou du mariage lui-même, ils ont créé une atmosphère émotionnelle, élégante et profondément personnelle.", author: "Camille & Thomas" },
        ],
      },
      cta: {
        title: "Prêts à commencer ?",
        subtitle: "Créons ensemble quelque chose de véritablement inoubliable",
        text: "Qu'il s'agisse d'une demande en mariage, d'un elopement intimiste ou d'un mariage de destination haut de gamme, partagez votre vision avec nous — nous donnerons vie à chaque détail à Marrakech et au Maroc.",
      },
    },

    proposal: {
      hero: {
        title: "Tout ce qu'il vous faut pour une demande en mariage inoubliable à Marrakech",
        paras: [
          "De la planification jusqu'au moment du “Yes”, nous prenons soin de chaque détail afin de créer une demande en mariage élégante, émotionnelle et inoubliable à Marrakech.",
          "Photographie personnalisée, vidéo, décoration, scénographie romantique et coordination discrète — tout est soigneusement imaginé pour transformer votre demande en mariage en un souvenir magique dans l'une des plus belles destinations romantiques au monde.",
        ],
      },
      stats: [
        { n: "120+", label: "Demandes en mariage organisées" },
        { n: "11", label: "Années d'expertise" },
        { n: "30+", label: "Pays de destination" },
        { n: "100%", label: "Satisfaction clients" },
      ],
      about: {
        title: "Qui se cache derrière Marrakech Proposal ?",
        paras: [
          "Je suis Erica, proposal & wedding planner de luxe basée à Marrakech, passionnée par la création d'expériences élégantes et inoubliables inspirées par la beauté du Maroc.",
          "Avec plus de 10 ans d'expérience dans l'événementiel haut de gamme, je me spécialise dans les demandes en mariage romantiques, elopements et célébrations intimistes conçus autour de la vision de chaque couple. Du désert d'Agafay aux rooftops privés et riads exclusifs, chaque détail est soigneusement pensé pour créer des moments authentiques, émotionnels et intemporels.",
          "Avec mon équipe, nous combinons créativité, organisation et sens du détail afin de transformer votre moment spécial en une expérience véritablement mémorable.",
        ],
      },
      commitment: {
        title: "La promesse Marrakech Proposal",
        items: [
          { icon: "✦", title: "Design romantique sur mesure", text: "Chaque demande en mariage est imaginée autour de votre histoire d'amour, de votre personnalité, de votre style et de l'émotion que vous souhaitez créer." },
          { icon: "◈", title: "Lieux emblématiques à Marrakech", text: "Des couchers de soleil dans le désert d'Agafay aux riads privés, rooftops, jardins et lieux de luxe, nous sélectionnons le cadre parfait pour votre moment." },
          { icon: "◎", title: "Organisation discrète", text: "Nous gérons la mise en place, le timing, la logistique, les prestataires et tous les détails surprise afin que tout paraisse naturel, fluide et sans stress." },
          { icon: "❋", title: "Émotion & élégance", text: "Des expériences romantiques, raffinées et inoubliables inspirées par la beauté, la chaleur et l'âme du Maroc." },
        ],
      },
      featured: {
        title: "Demandes en mariage à Marrakech",
        items: [
          { title: "Demande en mariage dans le désert", text: "Une expérience romantique et luxueuse dans le désert d'Agafay près de Marrakech, entourée de paysages spectaculaires, de bougies, d'une décoration élégante et de couchers de soleil inoubliables. Parfait pour les couples recherchant une demande intime et magique dans le désert marocain." },
          { title: "Demande en mariage sur rooftop", text: "Célébrez votre demande au-dessus des rooftops de Marrakech avec une vue panoramique, une décoration raffinée, des bougies, des fleurs et une atmosphère romantique sous les étoiles." },
          { title: "Demande en mariage au bord de la piscine", text: "Une demande élégante au bord de la piscine dans une villa de luxe ou un riad à Marrakech, combinant lumière douce, décoration romantique et atmosphère intime pour un moment inoubliable." },
          { title: "Demande en mariage en montgolfière", text: "Vivez une expérience unique au lever du soleil avec une demande en montgolfière au-dessus des paysages spectaculaires de Marrakech et des montagnes de l'Atlas." },
          { title: "Demande en mariage sur la plage", text: "Une demande romantique au bord de l'océan avec coucher de soleil, décoration élégante, bougies et ambiance intime à Agadir ou Essaouira." },
          { title: "Demande en mariage sur mesure", text: "Une expérience entièrement personnalisée imaginée autour de votre histoire, de votre vision et de votre style. Des lieux uniques aux concepts créatifs sur mesure, nous créons des demandes en mariage uniques à Marrakech." },
        ],
      },
      beyond: {
        title: "Au-delà de la demande en mariage",
        items: [
          { title: "Desert Proposal", text: "Une expérience magique au coucher du soleil dans le désert d'Agafay — bougies, paysages spectaculaires et ambiance romantique pour un “Yes” inoubliable.", bullets: ["Mise en scène désert luxe & décoration", "Bougies, fleurs & éclairage d'ambiance", "Coordination & organisation surprise"] },
          { title: "Rooftop Proposal", text: "Une demande intime au-dessus des rooftops de Marrakech avec vue panoramique, décoration raffinée et atmosphère romantique sous les étoiles.", bullets: ["Sélection de rooftop privé", "Décoration florale & ambiance aux bougies", "Installation complète & coordination discrète"] },
          { title: "Poolside Proposal", text: "Une demande élégante au bord de la piscine dans une villa de luxe ou un riad mêlant lumière douce, décoration romantique et élégance intemporelle.", bullets: ["Sélection de villa/riad de luxe", "Décoration poolside & mise en scène florale", "Planification & coordination sur place"] },
          { title: "Hot Air Balloon Proposal", text: "Une expérience unique au lever du soleil au-dessus des paysages de Marrakech et des montagnes de l'Atlas.", bullets: ["Coordination de l'expérience montgolfière", "Mise en scène romantique & détails célébration", "Transport & assistance surprise"] },
          { title: "Beach Proposal", text: "Une demande romantique au bord de l'océan avec coucher de soleil, décoration élégante et ambiance intime.", bullets: ["Installation plage & décoration romantique", "Ambiance sunset & décoration florale", "Organisation & coordination complète"] },
          { title: "Custom Proposal", text: "Une expérience entièrement personnalisée imaginée autour de votre histoire et de votre lieu de rêve à Marrakech.", bullets: ["Création de concept sur mesure", "Recherche de lieu & direction artistique", "Organisation complète & logistique"] },
        ],
      },
      how: {
        title: "Expériences de demandes en mariage inoubliables à Marrakech",
        ...how4([
          ["La Consultation", "Nous apprenons à connaître votre histoire et votre vision afin de créer une demande en mariage entièrement personnalisée avec tous les détails qui rendront ce moment unique."],
          ["Le Design & la Planification", "Notre équipe commence l'organisation de votre demande. Nous vous envoyons un déroulé détaillé avec toutes les informations nécessaires ainsi que des conseils pour préparer ce moment si important."],
          ["La Confirmation", "Votre date est confirmée une fois l'acompte de 50% reçu. Nous ne réservons aucune date sans dépôt. Le périmètre, le planning et les modalités de paiement sont confirmés clairement par écrit."],
          ["La Demande", "Le jour J, nous coordonnons le lieu et tous les prestataires afin de créer une mise en scène magique que votre partenaire n'oubliera jamais. Vous arrivez, vous faites votre demande… puis profitez pleinement de cette soirée inoubliable."],
        ]),
      },
      testimonials: {
        title: "Les mots de nos couples",
        items: [
          { text: "Marrakech Proposal a été parfait du début à la fin : communication, présentation et design. La demande en mariage surprise de ma fiancée à Marrakech était un rêve pour elle, et ce rêve est devenu réalité. Merci à Erica, Mohamed et toute l'équipe pour cette perfection.", author: "Nathaniel" },
          { text: "Je n'arrive toujours pas à croire à quel point ma demande était incroyable, tout cela grâce à Marrakech Proposal. Ils ont pris soin de chaque détail et le résultat dépassait tout ce que j'imaginais.", author: "Alejandro" },
          { text: "Je voulais faire ma demande à Marrakech mais j'étais complètement perdu jusqu'à ce que je découvre Marrakech Proposal. Cette équipe incroyable m'a accompagné de A à Z et tout s'est déroulé de manière fluide et parfaite. Je les recommande à tous ceux qui souhaitent faire leur demande à Marrakech.", author: "Julien" },
        ],
      },
      cta: {
        title: "Prêts à organiser votre demande en mariage ?",
        subtitle: "Créons ensemble un “Yes” inoubliable",
        text: "Partagez votre vision avec nous — nous imaginerons chaque détail romantique pour créer une expérience magique et inoubliable à Marrakech.",
      },
    },

    elopement: {
      hero: {
        title: "Tout ce qu'il vous faut pour un mariage intimiste à Marrakech",
        paras: [
          "De la sélection du lieu jusqu'aux derniers détails romantiques, nous créons des expériences d'elopement élégantes et soigneusement imaginées autour de votre histoire.",
          "Photographie, décoration, dîners privés, hébergements de luxe, expériences romantiques et coordination complète — chaque élément est pensé avec soin afin de rendre votre mariage intimiste à Marrakech intime, raffiné et inoubliable.",
        ],
      },
      stats: [
        { n: "80+", label: "Mariages intimistes organisés" },
        { n: "11", label: "Années d'expertise" },
        { n: "30+", label: "Pays de destination" },
        { n: "100%", label: "Satisfaction clients" },
      ],
      about: {
        title: "Qui sommes nous ?",
        paras: [
          "Je suis Erica, proposal & wedding planner de luxe basée à Marrakech, passionnée par la création d'expériences élégantes et inoubliables inspirées par la beauté du Maroc.",
          "Avec plus de 10 ans d'expérience dans l'événementiel haut de gamme, je me spécialise dans les demandes en mariage, elopements et célébrations intimistes conçus autour de la vision de chaque couple. Du désert d'Agafay aux rooftops privés et riads exclusifs, chaque détail est soigneusement imaginé afin de créer des moments authentiques, émotionnels et intemporels.",
          "Avec mon équipe, nous combinons créativité, organisation et attention aux détails afin de transformer votre moment spécial en une expérience véritablement mémorable.",
        ],
      },
      commitment: {
        title: "L'expérience mariage intimiste à Marrakech",
        items: [
          { icon: "✦", title: "Une intimité pensée dans chaque détail", text: "Des elopements soigneusement imaginés pour être personnels, élégants, émotionnels et profondément significatifs." },
          { icon: "◈", title: "Des lieux romantiques & confidentiels", text: "Riads privés, camps dans le désert, rooftops, jardins et paysages spectaculaires sélectionnés pour créer des moments inoubliables." },
          { icon: "◎", title: "Une escapade sans stress", text: "Hébergement, photographie, décoration, dîners, logistique et déroulé — tout est organisé avec fluidité afin que vous profitiez pleinement de votre expérience." },
          { icon: "❋", title: "Une atmosphère authentique & intemporelle", text: "Une expérience raffinée inspirée du Maroc mêlant romance, intimité et luxe discret." },
        ],
      },
      featured: {
        title: "Mariages intimistes à Marrakech",
        intro: "Découvrez des expériences mariages intimistes et élégamment orchestrées à Marrakech, pensées pour les couples recherchant romance, élégance et moments inoubliables.",
        items: [
          { title: "Destination mariage intimiste", text: "Une escapade romantique et luxueuse à Marrakech combinant lieux spectaculaires, décoration raffinée, expériences privées et célébrations intimistes imaginées autour de votre histoire d'amour." },
          { title: "Multi-Day mariage intimiste", text: "Une expérience immersive sur plusieurs jours comprenant dîners romantiques, escapades dans le désert, hébergements de luxe, activités exclusives et moments précieux partagés à Marrakech." },
          { title: "Adventure mariage intimiste", text: "Un elopement axé sur l'expérience et l'aventure avec couchers de soleil dans le désert d'Agafay, balades à dos de chameau, montgolfière, escapades dans l'Atlas et paysages spectaculaires." },
          { title: "Custom mariage intimiste", text: "Une expérience entièrement personnalisée imaginée autour de votre vision, de votre atmosphère, de votre style et des lieux de vos rêves à Marrakech." },
        ],
      },
      beyond: {
        title: "Au-delà du mariage intimiste",
        subtitle: "Des expériences élégantes au-delà de la cérémonie",
        items: [
          { title: "Romantic Private Dinner", text: "Un dîner intime aux chandelles dans un riad de luxe, un rooftop, une villa privée ou un décor désertique conçu pour des moments authentiques et inoubliables.", bullets: ["Sélection de lieu privé", "Décoration romantique & éclairage d'ambiance", "Coordination du dîner & design de l'expérience"] },
          { title: "Agafay Desert Experience", text: "Une escapade magique dans le désert avec coucher de soleil, balades à dos de chameau, camps de luxe et atmosphère immersive pour les couples en quête d'aventure et de romance.", bullets: ["Organisation de l'expérience désert", "Transport & logistique", "Dîner sunset & coordination des activités"] },
          { title: "Spa & Wellness Retreat", text: "Une expérience bien-être raffinée pensée pour la détente et la connexion à travers hammam, massages, soins et expériences spa privées.", bullets: ["Sélection spa & hammam de luxe", "Coordination bien-être", "Expériences relaxation pour couples"] },
          { title: "Guided Marrakech & Souks Tour", text: "Une immersion culturelle à travers la Médina, les souks, les lieux emblématiques et les trésors cachés de Marrakech accompagnés d'un guide privé.", bullets: ["Expérience guidée privée", "Découverte culturelle de Marrakech", "Itinéraire flexible & coordination"] },
        ],
      },
      how: {
        title: "Mariages intimistes à Marrakech",
        ...how4([
          ["Le Premier Échange", "Nous découvrons votre histoire, votre vision du voyage, l'atmosphère recherchée et l'expérience intime que vous souhaitez vivre ensemble à Marrakech."],
          ["Le Design de l'Expérience", "Des lieux romantiques à la photographie, en passant par les dîners, la décoration, l'hébergement et les activités, nous créons une expérience d'elopement entièrement personnalisée autour de votre vision."],
          ["La Confirmation", "Vos dates et lieux sont confirmés une fois l'acompte reçu. Nous finalisons ensuite ensemble le planning, la logistique et tous les détails de votre expérience."],
          ["L'Expérience Elopement", "Le jour J, nous coordonnons chaque détail en coulisses pendant que vous profitez pleinement du moment, célébrez votre amour et créez des souvenirs inoubliables."],
        ]),
      },
      testimonials: {
        title: "Des célébrations intimes & des souvenirs intemporels",
        items: [
          { text: "Notre elopement à Marrakech ressemblait à un véritable film romantique. Chaque détail avait été soigneusement pensé — le lieu, l'atmosphère, le dîner, la photographie — tout était absolument parfait.", author: "Emma & Lucas" },
          { text: "Nous voulions quelque chose d'intime, élégant et émotionnel, et l'équipe a dépassé toutes nos attentes. Marrakech fera désormais partie de notre histoire d'amour pour toujours.", author: "Sofia & Daniel" },
          { text: "Dès le premier appel, nous nous sommes sentis compris. Ils ont transformé notre vision en une magnifique expérience d'elopement sur plusieurs jours que nous n'oublierons jamais.", author: "Olivia & Matteo" },
        ],
      },
      cta: {
        title: "Prêts à organiser votre mariage intimiste ?",
        subtitle: "Créons ensemble une escapade inoubliable",
        text: "Partagez votre vision avec nous — nous imaginerons chaque détail romantique afin de créer une expérience élégante, intime et inoubliable à Marrakech.",
      },
    },

    wedding: {
      hero: {
        title: "Tout ce qu'il vous faut pour un mariage de luxe à Marrakech",
        paras: [
          "Des célébrations multi-jours aux mises en scène les plus spectaculaires, nous prenons en charge chaque aspect de votre mariage de destination avec créativité, élégance et précision.",
          "Recherche de lieux, expérience invités, décoration, divertissement, restauration, logistique et coordination complète — chaque détail est soigneusement pensé pour donner vie à votre vision dans les plus beaux décors de Marrakech et du Maroc.",
        ],
      },
      stats: [
        { n: "50+", label: "Mariages organisés" },
        { n: "11", label: "Années d'expertise" },
        { n: "30+", label: "Pays de destination" },
        { n: "100%", label: "Satisfaction clients" },
      ],
      about: {
        title: "Qui se cache derrière Marrakech Proposal ?",
        paras: [
          "Je suis Erica, wedding & proposal planner de luxe basée à Marrakech, passionnée par la création d'expériences élégantes et inoubliables inspirées par la beauté du Maroc.",
          "Avec plus de 10 ans d'expérience dans l'événementiel haut de gamme, je me spécialise dans les mariages de destination, célébrations intimistes et expériences romantiques conçues autour de la vision de chaque couple. Du désert d'Agafay aux riads privés, villas de luxe et palais exclusifs, chaque détail est soigneusement pensé pour créer des moments authentiques, émotionnels et intemporels.",
          "Avec mon équipe, nous combinons créativité, organisation et sens du détail afin de transformer votre célébration en une expérience véritablement mémorable.",
        ],
      },
      commitment: {
        title: "L'expérience Marrakech Wedding",
        items: [
          { icon: "✦", title: "Mariages entièrement sur mesure", text: "Chaque mariage est imaginé autour de votre culture, de votre vision, de l'expérience invités et de votre histoire personnelle." },
          { icon: "◈", title: "Lieux d'exception à Marrakech", text: "Palais de luxe, villas privées, riads, jardins et décors désertiques soigneusement sélectionnés pour correspondre à l'atmosphère de votre célébration." },
          { icon: "◎", title: "Organisation & coordination complète", text: "De la recherche de lieux à la gestion des prestataires, en passant par la logistique, la production et l'expérience invités — chaque détail est géré avec fluidité et précision." },
          { icon: "❋", title: "Luxe & émotion", text: "Des célébrations élégantes mêlant hospitalité marocaine, esthétique raffinée, émotion et expériences inoubliables." },
        ],
      },
      featured: {
        title: "Mariages de destination à Marrakech",
        intro: "Découvrez des expériences de mariage signature à Marrakech, pensées pour les couples recherchant élégance, culture et célébrations inoubliables.",
        items: [
          { title: "Luxury Destination Wedding", text: "Des mariages multi-jours à Marrakech avec lieux d'exception, décoration raffinée, hospitalité haut de gamme et expérience invités parfaitement orchestrée." },
          { title: "Kerala Wedding", text: "Un mariage sud-indien vibrant à Marrakech mêlant traditions du Kerala, décoration florale, cuisine authentique et lieux de célébration luxueux." },
          { title: "Indian Wedding", text: "Des mariages indiens colorés et immersifs avec Mehndi, Haldi, Sangeet, Baraat, cérémonie, réception et coordination complète haut de gamme." },
          { title: "Jewish Wedding", text: "Des mariages juifs élégants à Marrakech avec cérémonie sous la houppa, décoration raffinée, options de catering casher et sélection de lieux d'exception." },
          { title: "Afro-Luxury Wedding", text: "Une célébration vibrante de la culture africaine, de la musique, de la mode, des traditions et de l'hospitalité de luxe à Marrakech." },
          { title: "Custom Wedding Experience", text: "Une expérience de mariage entièrement personnalisée imaginée autour de votre culture, de votre vision, de votre atmosphère et de l'expérience souhaitée pour vos invités." },
        ],
      },
      beyond: {
        title: "Au-delà du mariage",
        subtitle: "Des expériences élégantes au-delà du jour J",
        items: [
          { title: "Welcome Dinner", text: "Le premier rassemblement donne le ton de la célébration — dîner raffiné, accueil chaleureux et atmosphère élégamment orchestrée pour recevoir vos invités.", bullets: ["Sélection du lieu & du catering", "Art de la table & éclairage", "Coordination & expérience invités"] },
          { title: "Mehndi / Sangeet Night", text: "Une soirée vibrante mêlant musique, danse, couleurs, divertissement et ambiance immersive inspirée des plus belles traditions indiennes.", bullets: ["Divertissement & production", "Design lumière & scénographie", "Timeline & coordination"] },
          { title: "Pool Party ou Brunch", text: "Une expérience élégante et détendue après le mariage, réunissant vos invités autour du soleil, de la musique, d'une gastronomie raffinée et d'une ambiance poolside chic.", bullets: ["Sélection du lieu avec piscine", "Coordination food & beverage", "Design d'ambiance & décoration"] },
          { title: "Expérience Désert pour les invités", text: "Une expérience inoubliable dans le désert d'Agafay avec couchers de soleil, camps de luxe, animations, dîner et immersion dans l'atmosphère marocaine.", bullets: ["Logistique désert & transferts", "Activités & animations", "Dîner & coordination invités"] },
        ],
      },
      how: {
        title: "Mariages de Luxe à Marrakech",
        ...how4([
          ["La Consultation", "Nous prenons le temps de comprendre votre vision, votre culture, votre style, l'expérience souhaitée pour vos invités et vos priorités afin de concevoir un mariage qui reflète véritablement votre histoire."],
          ["La Planification & le Design", "Notre équipe sélectionne les lieux, prestataires, décorations, expériences, logistique et atmosphère générale de votre mariage. Vous bénéficiez d'un processus structuré, d'un rétroplanning détaillé et d'un accompagnement personnalisé à chaque étape."],
          ["La Confirmation", "Vos dates et lieux sont officiellement réservés une fois l'acompte convenu reçu. Tous les détails d'organisation, échéanciers de paiement et périmètres des prestations sont ensuite confirmés clairement par écrit."],
          ["La Célébration", "De l'installation à la coordination des prestataires, en passant par la gestion des invités et le déroulement sur place, notre équipe orchestre chaque détail afin que vous puissiez profiter pleinement d'une expérience de mariage inoubliable à Marrakech."],
        ]),
      },
      testimonials: {
        title: "Des célébrations au-delà des attentes",
        items: [
          { text: "Notre mariage à Marrakech était encore plus beau que tout ce que nous avions imaginé. Chaque événement était élégant, émotionnel et parfaitement organisé. L'équipe a créé une expérience inoubliable pour nous comme pour chacun de nos invités.", author: "Priya & Arjun" },
          { text: "De la sélection du lieu jusqu'à la dernière soirée, tout a été géré avec un professionnalisme remarquable et une attention exceptionnelle aux détails. Nous nous sommes sentis accompagnés tout au long du processus.", author: "Chloe & Matthew" },
          { text: "Organiser un mariage à destination depuis l'étranger semblait compliqué au départ, mais l'équipe a rendu toute l'expérience fluide, créative et agréable. Marrakech est devenue le décor parfait pour la plus belle semaine de notre vie.", author: "Camila & David" },
          { text: "Notre célébration multi-jours a été magique du début à la fin. L'atmosphère, la décoration, la logistique, l'expérience invités et la coordination ont dépassé toutes nos attentes.", author: "Tara & Michael" },
        ],
      },
      cta: {
        title: "Prêts à célébrer votre histoire ?",
        subtitle: "Créons ensemble un mariage inoubliable",
        text: "Partagez votre vision avec nous — nous imaginerons et coordonnerons chaque détail de votre mariage de luxe à Marrakech.",
      },
    },
  },
  blog: {
    title: "Le Journal",
    subtitle: "Inspiration, guides et histoires depuis Marrakech",
    posts: [
      {
        title: "Où faire sa demande en mariage à Marrakech : cinq lieux que nous adorons",
        category: "Demandes",
        excerpt: "Des dunes d'Agafay aux chandelles aux rooftops privés au-dessus de la médina, découvrez les décors qui transforment une question en souvenir.",
        body: [
          "Marrakech offre une variété rare de décors à moins d'une heure les uns des autres. Le désert d'Agafay est parfait à l'heure dorée, quand les dunes de pierre s'embrasent et que l'Atlas apparaît à l'horizon. Un rooftop privé dans la médina est idéal pour une soirée intime sous les étoiles.",
          "Le patio d'un riad avec sa piscine aux bougies a un charme intemporel, tandis qu'un vol en montgolfière au lever du soleil conviendra aux couples aventuriers. Quel que soit votre choix, l'essentiel est de concevoir ce moment autour de votre histoire — et de laisser une équipe locale gérer le timing, les prestataires et la surprise.",
        ],
      },
      {
        title: "Comment organiser un mariage intimiste au Maroc",
        category: "Mariages intimistes",
        excerpt: "Saisons, lieux et petits détails qui rendent une célébration intime si fluide.",
        body: [
          "Les meilleures saisons pour un elopement à Marrakech sont le printemps et l'automne, lorsque les journées sont douces et les soirées agréables. Commencez par choisir l'atmosphère — un riad privé, un camp dans le désert, ou un mélange des deux sur plusieurs jours.",
          "Une fois la vision définie, nous organisons l'hébergement, la photographie, la décoration, les dîners privés et la logistique, pour que votre seule mission soit de profiter du moment à deux.",
        ],
      },
      {
        title: "Organiser un mariage de destination à Marrakech : le calendrier",
        category: "Mariages",
        excerpt: "Un aperçu serein, étape par étape, de ce qu'il faut réserver et quand, de la première consultation au brunch d'adieu.",
        body: [
          "Douze à dix-huit mois avant la date, nous commençons par la consultation, la recherche de lieux et la réservation de vos dates. Dans les mois suivants, la décoration, le divertissement, la restauration et l'expérience invités sont conçus dans le détail.",
          "Lors des dernières semaines, nous finalisons le rétroplanning, les transferts et la logistique sur place, afin que votre célébration multi-jours se déroule avec fluidité, du dîner de bienvenue au brunch d'adieu.",
        ],
      },
    ],
  },
};

export default fr;
