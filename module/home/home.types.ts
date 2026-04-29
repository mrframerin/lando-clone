export type HomeImage = {
  src: string;
  alt: string;
};

export type HomeNavLink = {
  href: string;
  label: string;
  current: boolean;
  strokeWidth: string;
  hidden?: boolean;
};

export type HomeLink = {
  href: string;
  label: string;
};

export type HomeData = {
  seo: {
    title: string;
    description: string;
  };
  fragments: {
    styleEmbedsHtml: string;
    pageAfterHeroHtml: string;
  };
  navMenuImages: HomeImage[];
  navLinks: HomeNavLink[];
  socialLinks: HomeLink[];
  chrome: {
    storeHref: string;
    businessEmail: string;
    navHelmetLabel: string;
    mobileLandscapeTitle: string;
    mobileLandscapeSubtitle: string;
    preloaderButtonText: string;
  };
  hero: {
    pageTitle: string;
    pageSubtitle: string;
    nextRaceLabel: string;
    nextRace: {
      href: string;
      track: string;
      suffix: string;
      circuitInputTrack: string;
    };
    heroTagline: string;
    mobileHeroTextSrc: string;
    mobileHeroTextAlt: string;
    touchUnlockText: string;
    touchLockText: string;
    marqueeSignatureSrc: string;
    marqueeSignatureAlt: string;
    marqueeLogoSrc: string;
    marqueeMessage: string;
    impactEyebrow: string;
    impactHtml: string;
  };
};
