import type { LangContent } from "./types";

const aboutEn = {
  title: "Who does it?",
  paras: [
    "I'm Erica, a luxury proposal & wedding planner based in Marrakech, passionate about creating elegant and unforgettable experiences inspired by the beauty of Morocco.",
    "With over 10 years of experience in luxury events, I specialize in romantic proposals, elopements, and intimate celebrations thoughtfully designed around each couple's vision. From the Agafay Desert to private riads and rooftops, every detail is carefully curated to create authentic, emotional, and timeless moments.",
    "Together with my team, we combine creativity, organization, and attention to detail to transform your special occasion into a truly memorable experience.",
  ],
};

const en: LangContent = {
  nav: {
    home: "Home Page",
    proposal: "Marriage Proposal",
    elopement: "Elopement",
    wedding: "Wedding",
    blog: "Blog",
  },
  ui: {
    brandTag: "Proposals · Elopements · Weddings",
    inquire: "Inquire",
    explore: "Explore",
    discover: "Discover",
    eyebrowAbout: "About",
    eyebrowCommitment: "Our Commitment",
    eyebrowFeatured: "Featured Work",
    eyebrowHow: "How It Works",
    eyebrowTestimonials: "Client Stories",
    step: "Step",
    form: {
      name: "Your names",
      email: "Email address",
      date: "Preferred date",
      type: "I'm dreaming of",
      types: ["A marriage proposal", "An intimate elopement", "A luxury wedding", "Something custom"],
      message: "Tell us your story & vision",
      send: "Share Your Vision",
      thanks: "Thank you",
      thanksText: "Your message is on its way. We'll be in touch very soon to begin designing your experience.",
    },
    footerText: "Luxury proposals, elopements & weddings in Marrakech and Morocco.",
    footerRights: "All rights reserved.",
    readMore: "Read article",
    readLess: "Close",
    languageLabel: "Language",
    menu: "Menu",
  },
  pages: {
    home: {
      hero: {
        title: "Everything You Need for an Unforgettable Celebration in Marrakech",
        paras: [
          "From romantic proposals and intimate elopements to luxury destination weddings, we take care of every detail to create elegant, emotional, and beautifully curated experiences in Marrakech.",
          "Venue sourcing, styling, photography, décor, logistics, guest experience, and seamless coordination — all thoughtfully designed around your vision to make every moment truly unforgettable.",
        ],
      },
      stats: [
        { n: "200+", label: "Romantic Experiences Curated" },
        { n: "11", label: "Years of Expertise" },
        { n: "30+", label: "Destination Countries" },
        { n: "100%", label: "Client Satisfaction" },
      ],
      about: aboutEn,
      commitment: {
        title: "The Marrakech Romance Promise",
        items: [
          { icon: "✦", title: "Tailored Experiences", text: "Every proposal, elopement, and wedding is thoughtfully designed around your story, vision, and atmosphere." },
          { icon: "◈", title: "Exceptional Marrakech Venues", text: "From Agafay Desert sunsets to luxury riads, rooftops, villas, and palaces, we select the perfect setting for every celebration." },
          { icon: "◎", title: "Seamless Planning & Coordination", text: "From logistics and styling to guest experience and execution, every detail is handled with care and precision." },
          { icon: "❋", title: "Emotion, Elegance & Authenticity", text: "Refined celebrations inspired by Moroccan beauty, intimacy, hospitality, and unforgettable moments." },
        ],
      },
      featured: {
        title: "Romantic celebrations in Marrakech & Morocco",
        intro: "From the first “yes” to the wedding day itself, we design unforgettable moments for couples who want their love story to feel personal, elegant, and deeply memorable.",
        items: [
          { title: "Luxury Marriage Proposals", tag: "A magical moment designed around your love story", text: "From candlelit desert setups in Agafay to private rooftops, riads, poolside scenes, hot air balloon experiences, and custom surprise concepts, we create luxury marriage proposals in Marrakech that feel intimate, emotional, and timeless." },
          { title: "Intimate Elopements", tag: "A meaningful celebration for just the two of you — or your closest loved ones", text: "For couples dreaming of a romantic escape, we design intimate elopements in Marrakech and Morocco with beautiful venues, refined styling, photography, private dinners, and seamless coordination from start to finish." },
          { title: "Destination Weddings", tag: "Multi-day wedding experiences in Morocco's most beautiful settings", text: "From luxury riads and private villas to palaces, gardens, desert camps, and full wedding weekends, we plan destination weddings in Marrakech that blend elegance, culture, hospitality, and flawless execution." },
        ],
      },
      beyond: {
        title: "Beyond the Celebration",
        intro: "Luxury marriage proposals, intimate elopements, destination weddings, and romantic dinners, each experience thoughtfully designed to create unforgettable memories in Marrakech.",
        items: [],
      },
      how: {
        title: "Weddings, Elopements & Proposals in Marrakech",
        steps: [
          { title: "The Consultation", text: "We begin by understanding your vision, story, expectations, and desired atmosphere to create an experience that feels personal and meaningful." },
          { title: "The Creative Planning", text: "Our team designs and coordinates every aspect of the experience — venues, styling, suppliers, logistics, guest experience, and timeline — with elegance and attention to detail." },
          { title: "Secure", text: "Dates and venues are secured once the deposit is received. All planning details and payment schedules are then confirmed clearly and professionally." },
          { title: "The Experience", text: "Whether it's a proposal, intimate elopement, or luxury wedding, we handle everything behind the scenes so you can fully enjoy every unforgettable moment in Marrakech." },
        ],
      },
      testimonials: {
        title: "Love Stories Beautifully Brought to Life",
        items: [
          { text: "From the first conversation until the final celebration, the team made everything feel effortless and incredibly special. Their creativity, organization, and attention to detail are truly exceptional.", author: "Sarah & Karim" },
          { text: "Our wedding guests are still talking about the experience months later. Every event, every dinner, every moment was beautifully designed and perfectly coordinated.", author: "Priya & Arjun" },
          { text: "Whether it was the proposal, the elopement planning, or the wedding celebration itself, they created an atmosphere that felt emotional, elegant, and deeply personal.", author: "Camille & Thomas" },
        ],
      },
      cta: {
        title: "Ready to Begin?",
        subtitle: "Let's Create Something Truly Unforgettable Together",
        text: "Whether it's a proposal, an intimate elopement, or a luxury wedding celebration, share your vision with us — we'll bring every detail to life in Marrakech and Morocco.",
      },
    },

    proposal: {
      hero: {
        title: "Everything You Need for a Dreamy Proposal in Marrakech",
        paras: [
          "From planning to the perfect click: we take care of every detail to make your proposal unforgettable. Personalized photography, video, and decor in one of the most breathtaking cities in the world.",
        ],
      },
      stats: [
        { n: "120+", label: "Marriage Proposals Planned" },
        { n: "11", label: "Years of Expertise" },
        { n: "30+", label: "Destination Countries" },
        { n: "100%", label: "Client Satisfaction" },
      ],
      about: aboutEn,
      commitment: {
        title: "The Marrakech Proposal Promise",
        items: [
          { icon: "✦", title: "Tailored Romantic Design", text: "Every proposal is created around your love story, personality, style, and the emotion you want to create." },
          { icon: "◈", title: "Iconic Marrakech Locations", text: "From Agafay Desert sunsets to private riads, rooftops, gardens, and luxury venues, we select the perfect setting for your moment." },
          { icon: "◎", title: "Discreet Planning", text: "We handle the setup, timing, logistics, suppliers, and surprise details so everything feels effortless and natural." },
          { icon: "❋", title: "Emotion with Elegance", text: "Romantic, refined, and unforgettable experiences designed with Moroccan beauty, warmth, and soul." },
        ],
      },
      featured: {
        title: "Signature marriage proposals in Marrakech",
        items: [
          { title: "Desert Proposal", text: "A romantic luxury proposal experience in the Agafay Desert near Marrakech, surrounded by breathtaking landscapes, candlelight, elegant décor, and unforgettable sunset views. Perfect for couples looking for an intimate and magical desert engagement in Marrakech." },
          { title: "Rooftop Proposal", text: "Celebrate your proposal above the vibrant city of Marrakech on a private rooftop with panoramic views, refined styling, candles, flowers, and a romantic atmosphere under the stars. Ideal for elegant and intimate Marrakech proposal experiences." },
          { title: "Poolside Proposal", text: "A sophisticated poolside marriage proposal designed in a luxury villa or riad in Marrakech, combining romantic décor, soft lighting, floral styling, and a private atmosphere for an unforgettable moment." },
          { title: "Hot Air Balloon Proposal", text: "Create a once-in-a-lifetime engagement experience above the breathtaking landscapes of Marrakech with a luxury hot air balloon proposal at sunrise, combining adventure, romance, and spectacular panoramic views." },
          { title: "Beach Proposal", text: "A dreamy beach proposal experience with elegant décor, candles, flowers, and sunset views designed to create an intimate and unforgettable engagement atmosphere by the ocean in Agadir or Essaouira." },
          { title: "Custom Proposal", text: "A fully personalized marriage proposal experience tailored to your vision, story, and style. From unique locations to bespoke décor and surprise planning, we create one-of-a-kind proposal moments anywhere in Marrakech." },
        ],
      },
      beyond: {
        title: "Beyond the Proposal",
        subtitle: "Romantic experiences beyond the “Yes”",
        intro: "Luxury marriage proposals, intimate elopements, destination weddings, romantic dinners, and bespoke celebrations — each experience thoughtfully designed to create unforgettable memories in Marrakech and Morocco.",
        items: [
          { title: "Desert Proposal", text: "A magical sunset experience in the Agafay Desert — candlelight, breathtaking landscapes, and a romantic atmosphere designed for an unforgettable “Yes”.", bullets: ["Luxury desert setup + styling", "Candles, flowers + ambient lighting", "Coordination + surprise planning"] },
          { title: "Rooftop Proposal", text: "An intimate proposal above the rooftops of Marrakech with panoramic views, refined décor, and a romantic atmosphere under the stars.", bullets: ["Private rooftop venue selection", "Floral styling + candlelit ambiance", "Full setup + discreet coordination"] },
          { title: "Poolside Proposal", text: "An elegant poolside proposal in a luxury villa or riad combining soft lighting, romantic décor, and timeless sophistication.", bullets: ["Luxury villa/riad sourcing", "Poolside styling + floral décor", "Planning + on-site coordination"] },
          { title: "Hot Air Balloon Proposal", text: "A once-in-a-lifetime sunrise proposal experience above the breathtaking landscapes of Marrakech and the Atlas Mountains.", bullets: ["Balloon experience coordination", "Romantic setup + celebration details", "Transportation + surprise assistance"] },
          { title: "Beach Proposal", text: "A dreamy seaside proposal with sunset views, elegant styling, candles, and a romantic atmosphere by the ocean.", bullets: ["Beach setup + romantic décor", "Sunset ambiance + floral styling", "Full planning + coordination"] },
          { title: "Custom Proposal", text: "A fully personalized proposal experience tailored to your story, vision, and dream setting anywhere in Marrakech.", bullets: ["Bespoke concept creation", "Venue sourcing + creative direction", "Complete planning + logistics"] },
        ],
      },
      how: {
        title: "Unforgettable Marriage Proposal Experiences in Marrakech",
        steps: [
          { title: "The Consultation", text: "We learn about your relationship and your proposal goals and create a tailored proposal plan with all the special elements that you will just love." },
          { title: "The Design", text: "The team get to work planning your proposal. We send you a detailed itinerary with everything that you need to know along with helpful hints and tips on how to ask the most important question." },
          { title: "Secure", text: "Your date is confirmed once a 50% non-refundable deposit is received. We do not hold dates without a deposit. The scope, timeline, and payment schedule are confirmed in writing." },
          { title: "The Proposal", text: "On the day, we will be busy working with the venue and all the suppliers to create a magical setup for you that your partner will just love. You arrive, propose and spend the evening celebrating." },
        ],
      },
      testimonials: {
        title: "Words from Our Couples",
        items: [
          { text: "Marrakech Proposal were perfect with their communication, presentation, and design for my secret proposal to my fiancé. This was actually a dream for my fiancé to receive her proposal in Marrakech and the dream was fulfilled. I want to thank Erica, Mohamed, and the rest of the team for the perfection!", author: "Nathaniel" },
          { text: "I can't believe how amazing my proposal was, all thanks to Marrakech Proposal! They took care of everything, and the result was beyond what I imagined. Thank you!", author: "Alejandro" },
          { text: "I wanted to do my proposal in Marrakech and I was so confused until I found Marrakech Proposal. That amazing team helped me from A to Z and everything went just so smooth with them. I recommend them to everyone who wants to come do a proposal in Marrakech.", author: "Julien" },
        ],
      },
      cta: {
        title: "Ready to Plan Your Proposal?",
        subtitle: "Let's Create an Unforgettable “Yes” Together",
        text: "Share your vision with us — we'll design every romantic detail to create a magical proposal experience in Marrakech.",
      },
    },

    elopement: {
      hero: {
        title: "Everything You Need for an Intimate Elopement in Marrakech",
        paras: [
          "From venue selection to the final romantic details, we create beautifully curated elopement experiences designed around your story.",
          "Photography, styling, private dinners, luxury accommodations, and seamless coordination — everything thoughtfully planned to make your Marrakech elopement intimate, elegant, and unforgettable.",
        ],
      },
      stats: [
        { n: "80+", label: "Intimate Elopements Designed" },
        { n: "11", label: "Years of Expertise" },
        { n: "30+", label: "Destination Countries" },
        { n: "100%", label: "Client Satisfaction" },
      ],
      about: aboutEn,
      commitment: {
        title: "The Marrakech Elopement Experience",
        items: [
          { icon: "✦", title: "Intimate by Design", text: "Thoughtfully curated elopements created to feel personal, emotional, elegant, and deeply meaningful." },
          { icon: "◈", title: "Romantic Hidden Locations", text: "Private riads, desert camps, rooftops, gardens, and breathtaking landscapes selected for unforgettable moments." },
          { icon: "◎", title: "Stress-Free Escape", text: "Accommodation, photography, styling, dinners, logistics, and timeline — everything seamlessly organized for you." },
          { icon: "❋", title: "Authentic & Timeless Atmosphere", text: "A refined Moroccan experience blending romance, intimacy, and effortless luxury." },
        ],
      },
      featured: {
        title: "Elopements in Marrakech",
        intro: "Discover intimate and beautifully curated elopement experiences in Marrakech, designed for couples seeking romance, elegance, and unforgettable moments.",
        items: [
          { title: "Destination Elopement", text: "A romantic luxury escape in Marrakech combining breathtaking venues, refined styling, private experiences, and intimate celebrations designed entirely around your love story." },
          { title: "Multi-Day Elopement", text: "An immersive multi-day experience including romantic dinners, desert escapes, luxury stays, curated activities, and meaningful moments shared over several unforgettable days in Marrakech." },
          { title: "Adventure Elopement", text: "An experience-driven elopement featuring Agafay Desert sunsets, camel rides, hot air balloons, Atlas Mountains escapes, and breathtaking landscapes for adventurous couples." },
          { title: "Custom Elopement", text: "A fully personalized elopement experience tailored to your vision, atmosphere, style, and dream locations across Marrakech." },
        ],
      },
      beyond: {
        title: "Beyond Elopements",
        subtitle: "Elegant experiences beyond the elopement day",
        intro: "From romantic escapes to immersive Marrakech moments, each experience is thoughtfully curated to extend the magic of your elopement beyond the ceremony itself.",
        items: [
          { title: "Romantic Private Dinner", text: "An intimate candlelit dinner in a luxury riad, rooftop, villa, or desert setting designed for meaningful moments and unforgettable memories.", bullets: ["Private venue selection", "Romantic décor + ambient lighting", "Dinner coordination + experience design"] },
          { title: "Agafay Desert Experience", text: "A magical desert escape featuring sunset views, camel rides, luxury camps, and immersive Marrakech atmosphere for couples seeking adventure and romance.", bullets: ["Desert experience curation", "Transportation + logistics", "Sunset dinner + activities coordination"] },
          { title: "Spa & Wellness Retreat", text: "A peaceful luxury experience designed for relaxation and connection through hammam rituals, massages, wellness moments, and private spa experiences.", bullets: ["Luxury spa & hammam selection", "Wellness experience coordination", "Couple relaxation experiences"] },
          { title: "Guided Marrakech & Souks Tour", text: "A curated cultural experience through Marrakech's Medina, souks, hidden gems, and iconic locations with a private local guide.", bullets: ["Private guided experience", "Marrakech cultural discovery", "Flexible itinerary + coordination"] },
        ],
      },
      how: {
        title: "Intimate Elopements in Marrakech",
        steps: [
          { title: "The Discovery Call", text: "We learn about your story, travel vision, preferred atmosphere, and the type of intimate experience you want to create together in Marrakech." },
          { title: "The Experience Design", text: "From romantic venues and photography to dinners, styling, accommodation, and activities, we carefully curate a personalized elopement experience around your vision." },
          { title: "Secure", text: "Your dates and venues are confirmed once the deposit is received. We then finalize the planning timeline, logistics, and all experience details together." },
          { title: "The Elopement Experience", text: "On the day, we coordinate every detail behind the scenes while you focus entirely on living the moment, celebrating your love, and creating unforgettable memories." },
        ],
      },
      testimonials: {
        title: "Intimate Celebrations, Timeless Memories",
        items: [
          { text: "Our elopement in Marrakech felt like something out of a movie. Every detail was thoughtfully curated — the venue, the atmosphere, the dinner, the photography — everything was simply perfect.", author: "Emma & Lucas" },
          { text: "We wanted something intimate, elegant, and emotional, and the team exceeded all our expectations. Marrakech became part of our love story forever.", author: "Sofia & Daniel" },
          { text: "From the very first call, we felt understood. They transformed our vision into a beautiful multi-day elopement experience we will never forget.", author: "Olivia & Matteo" },
        ],
      },
      cta: {
        title: "Ready to Escape Together?",
        subtitle: "Let's Create an Intimate & Meaningful Celebration",
        text: "From breathtaking venues to romantic experiences, we'll bring your dream elopement to life in Marrakech.",
      },
    },

    wedding: {
      hero: {
        title: "Everything You Need for a Luxury Wedding in Marrakech",
        paras: [
          "From multi-day celebrations to breathtaking wedding setups, we handle every aspect of your destination wedding with creativity, elegance, and precision.",
          "Venue sourcing, guest experience, décor, entertainment, catering, logistics, and full wedding coordination — all designed to bring your vision to life in the most magical settings across Marrakech and Morocco.",
        ],
      },
      stats: [
        { n: "50+", label: "Weddings Curated" },
        { n: "11", label: "Years of Expertise" },
        { n: "30+", label: "Destination Countries" },
        { n: "100%", label: "Client Satisfaction" },
      ],
      about: aboutEn,
      commitment: {
        title: "The Marrakech Wedding Experience",
        items: [
          { icon: "✦", title: "Bespoke Wedding Design", text: "Every wedding is thoughtfully curated around your culture, vision, guest experience, and personal story." },
          { icon: "◈", title: "Exceptional Venues in Marrakech", text: "Luxury palaces, private villas, riads, gardens, and desert settings carefully selected to match your celebration style." },
          { icon: "◎", title: "Full Wedding Planning & Coordination", text: "From venue sourcing and supplier management to logistics, production, and guest flow — every detail handled seamlessly." },
          { icon: "❋", title: "Luxury with Meaning", text: "Elegant multi-day celebrations blending Moroccan hospitality, refined aesthetics, emotion, and unforgettable experiences." },
        ],
      },
      featured: {
        title: "Signature Destination Weddings in Marrakech",
        intro: "Explore signature wedding experiences in Marrakech, designed for couples seeking elegance, culture, and unforgettable destination celebrations.",
        items: [
          { title: "Luxury Destination Wedding", text: "Multi-day weddings in Marrakech with exceptional venues, refined décor, premium hospitality, and seamless guest experiences." },
          { title: "Kerala Wedding", text: "A vibrant South Indian wedding in Marrakech, blending Kerala rituals, floral design, authentic cuisine, and luxury celebration settings." },
          { title: "Indian Wedding", text: "Colorful multi-day Indian weddings with Mehndi, Haldi, Sangeet, Baraat, ceremony, reception, and full luxury coordination." },
          { title: "Jewish Wedding", text: "Elegant Jewish weddings in Marrakech with chuppah ceremonies, refined styling, kosher catering options, and beautiful venue curation." },
          { title: "Afro-Luxury Wedding", text: "A vibrant celebration of African culture, music, fashion, traditions, and luxury hospitality in Marrakech." },
          { title: "Custom Wedding Experience", text: "A fully bespoke wedding in Marrakech tailored to your culture, vision, atmosphere, and guest experience." },
        ],
      },
      beyond: {
        title: "Beyond Weddings",
        subtitle: "Elegant events beyond the wedding day",
        intro: "Multi-day wedding experiences thoughtfully designed to create unforgettable memories for you and your guests in Marrakech.",
        items: [
          { title: "Welcome Dinner", text: "The first gathering sets the tone — refined dining, warm hosting, and a beautifully curated atmosphere to welcome your guests.", bullets: ["Venue + catering selection", "Tablescapes + lighting", "Coordination + guest experience"] },
          { title: "Mehndi / Sangeet Night", text: "A vibrant celebration filled with music, dance, colors, entertainment, and immersive atmosphere inspired by unforgettable Indian wedding traditions.", bullets: ["Entertainment + production", "Styling + lighting design", "Timeline + coordination"] },
          { title: "Pool Party or Brunch", text: "A relaxed and elegant post-wedding experience bringing guests together around sunshine, music, refined dining, and beautiful poolside ambiance.", bullets: ["Poolside venue selection", "Food & beverage coordination", "Styling + atmosphere design"] },
          { title: "Desert Experience for Guests", text: "An unforgettable Marrakech experience for your guests featuring Agafay Desert sunsets, luxury camps, entertainment, dinners, and immersive Moroccan ambiance.", bullets: ["Desert logistics + transfers", "Activities + entertainment", "Dinner + guest coordination"] },
        ],
      },
      how: {
        title: "Luxury Weddings in Marrakech",
        steps: [
          { title: "The Consultation", text: "We take the time to understand your vision, culture, guest experience, style, and priorities to begin designing a wedding celebration that truly reflects your story." },
          { title: "The Planning & Design", text: "Our team curates the venues, suppliers, décor, experiences, logistics, and atmosphere of your wedding. You receive a structured planning process, detailed timelines, and personalized guidance throughout every stage." },
          { title: "Secure", text: "Your wedding dates and venues are officially secured once the agreed deposit is received. All planning details, payment schedules, and event scope are confirmed transparently in writing." },
          { title: "The Celebration", text: "From setup and supplier coordination to guest flow and on-site management, our team orchestrates every detail so you can fully enjoy an unforgettable wedding experience in Marrakech." },
        ],
      },
      testimonials: {
        title: "Celebrations Designed Beyond Expectations",
        items: [
          { text: "Our wedding in Marrakech was everything we dreamed of and more. Every event felt elegant, emotional, and perfectly organized. The team created an unforgettable experience not only for us, but for every single guest.", author: "Priya & Arjun" },
          { text: "From venue selection to the final evening, everything was handled with incredible professionalism and attention to detail. We truly felt supported throughout the entire journey.", author: "Chloe & Matthew" },
          { text: "Planning a destination wedding from abroad felt overwhelming at first, but the team made the process smooth, creative, and enjoyable. Marrakech became the perfect setting for the most beautiful week of our lives.", author: "Camila & David" },
          { text: "Our multi-day wedding celebration was magical from beginning to end. The atmosphere, décor, logistics, guest experience, and coordination exceeded all our expectations.", author: "Tara & Michael" },
        ],
      },
      cta: {
        title: "Ready to Celebrate Your Story?",
        subtitle: "Let's Create a Wedding to Remember Forever",
        text: "Share your vision with us — we'll design and coordinate every detail of your luxury wedding celebration in Marrakech.",
      },
    },
  },
  blog: {
    title: "The Journal",
    subtitle: "Inspiration, guides and stories from Marrakech",
    posts: [
      {
        title: "Where to Propose in Marrakech: Five Settings We Love",
        category: "Proposals",
        excerpt: "From candlelit Agafay dunes to private rooftops above the medina, discover the settings that turn a question into a memory.",
        body: [
          "Marrakech offers a rare variety of settings within an hour of each other. The Agafay Desert is perfect at golden hour, when the stony dunes glow and the Atlas Mountains appear on the horizon. A private rooftop in the medina is ideal for an intimate evening under the stars.",
          "A riad courtyard with a candlelit pool feels timeless, while a sunrise hot air balloon flight is perfect for adventurous couples. Whatever you choose, the key is to design the moment around your story — and let a local team handle the timing, suppliers and surprise.",
        ],
      },
      {
        title: "How to Plan an Elopement in Morocco",
        category: "Elopements",
        excerpt: "Permits, seasons, venues and the little details that make an intimate celebration feel effortless.",
        body: [
          "The best seasons for an elopement in Marrakech are spring and autumn, when days are warm and evenings are soft. Start by choosing the atmosphere — a private riad, a desert camp, or a mix of both over several days.",
          "Once the vision is set, we organize accommodation, photography, styling, private dinners and logistics, so your only job is to enjoy the moment together.",
        ],
      },
      {
        title: "Planning a Destination Wedding in Marrakech: A Timeline",
        category: "Weddings",
        excerpt: "A calm, step-by-step overview of what to book and when, from the first consultation to the final farewell brunch.",
        body: [
          "Twelve to eighteen months before your date, we begin with the consultation, venue sourcing and securing your dates. In the following months, décor, entertainment, catering and guest experience are designed in detail.",
          "In the final weeks we finalize timelines, transfers and on-site logistics, so that your multi-day celebration flows beautifully from the welcome dinner to the farewell brunch.",
        ],
      },
    ],
  },
};

export default en;
