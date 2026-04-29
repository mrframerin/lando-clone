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

export type HomeAssetImage = {
  src: string;
  alt: string;
  srcSet?: string;
  sizes?: string;
};

export type HomeHorizontalCard = {
  wrapperClass: string;
  layoutClass?: string;
  eyebrowClass: string;
  title: string;
  imageWrapClass: string;
  image: HomeAssetImage;
  pill?: {
    number: string;
    iconSrc: string;
  };
};

export type HomeData = {
  seo: {
    title: string;
    description: string;
  };
  navMenuImages: HomeImage[];
  navLinks: HomeNavLink[];
  socialLinks: HomeLink[];
  horizontalSection: {
    track: {
      glChangeTo: string;
      glChangeFrom: string;
      hColorFrom: string;
      hColorTo: string;
    };
    topCards: HomeHorizontalCard[];
    calloutOne: {
      textHtml: string;
      signature: HomeAssetImage;
    };
    featureCard: {
      title: string;
      eyebrowClass: string;
      imageWrapClass: string;
      image: HomeAssetImage;
    };
    midCards: HomeHorizontalCard[];
    lowerCards: HomeHorizontalCard[];
    calloutTwo: {
      text: string;
      signature: HomeAssetImage;
    };
    finalCards: HomeHorizontalCard[];
  };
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
