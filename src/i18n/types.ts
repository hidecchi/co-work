export type Lang = "ja" | "en";

export type HowToUseStep = {
  title: string;
  description: string;
  image: string;
};

export type Translations = {
  seo: {
    title: string;
    description: string;
    ogImageAlt: string;
    locale: string;
    ogLocale: string;
  };
  header: {
    mainNav: string;
    mobileNav: string;
    menuOpen: string;
    menuClose: string;
    navHowToUse: string;
    navAbout: string;
    navAmenities: string;
    navAccess: string;
    navInformation: string;
    navMedia: string;
    navFaq: string;
    navContact: string;
    headerCta: string;
    langSwitch: string;
    langSwitchAria: string;
  };
  hero: {
    h1: string;
    bgText: string;
    titleLine1: string;
    titleLine2: string;
    tagline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    slideAlts: [string, string, string];
    headlineLine1: string;
    headlineLine2: string;
    cta: string;
    entryFeePrefix: string;
    entryFeeSuffix: string;
    unlimited: string;
    imageAlt: string;
    openBadgeDate: string;
    openBadgeText: string;
  };
  about: {
    lead: string;
    markerFee: string;
    opening: string;
    markerNoMembership: string;
    closing: string;
    featuresHeading: string;
    features: string[];
    paymentsHeading: string;
    paymentsAlt: string;
  };
  howToUse: {
    label: string;
    heading: string;
    steps: HowToUseStep[];
  };
  information: {
    label: string;
    heading: string;
    locationLead: string;
    mapTitle: string;
    nameLabel: string;
    name: string;
    addressLabel: string;
    addressLine1: string;
    addressLine2: string;
    addressNote: string;
    hoursLabel: string;
    hours: string;
    seatsLabel: string;
    seats: string;
    paymentLabel: string;
    payment: string;
    securityLabel: string;
    security: string;
  };
  media: {
    title: string;
    description: string;
    heading: string;
    label: string;
    lead: string;
    empty: string;
    backToList: string;
    readMore: string;
    publishedOn: string;
    updatedOn: string;
    toc: string;
    breadcrumbHome: string;
    breadcrumbLabel: string;
  };
  contact: {
    title: string;
    description: string;
    heading: string;
    label: string;
    breadcrumbLabel: string;
    lead: string;
    nameLabel: string;
    emailLabel: string;
    phoneLabel: string;
    companyLabel: string;
    messageLabel: string;
    required: string;
    submit: string;
    privacyHeading: string;
    privacyIntro: string;
    privacySections: {
      title: string;
      body: string;
    }[];
    privacyAgreeLabel: string;
  };
  faq: {
    title: string;
    description: string;
    heading: string;
    label: string;
    breadcrumbLabel: string;
    lead: string;
    items: {
      question: string;
      answer: string;
    }[];
  };
  footer: {
    navLabel: string;
    menu: string;
    contactHeading: string;
    privacy: string;
    copyright: string;
  };
  recruitmentBanner: {
    label: string;
    text: string;
    close: string;
  };
};
