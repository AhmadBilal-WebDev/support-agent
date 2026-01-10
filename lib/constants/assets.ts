// Image assets
export const IMAGES = {
  logo: "https://pakwakeels.s3.ap-south-1.amazonaws.com/logo.png",
  main: "/images/main.jpg",
  main2: "/images/main2.jpg",
  about: "/images/about.jpg",
  team: "/images/team.jpg",
  judge: "/images/judge.jpg",

  kamran: "/images/kamran.png",
  kashan: "/images/kashan.jpg",
  farhan: "/images/farhan.jpg",

  googlePlayStore:
    "https://freelogopng.com/images/all_img/1664287128google-play-store-logo-png.png",
  appStore:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Download_on_the_App_Store_Badge.svg/2560px-Download_on_the_App_Store_Badge.svg.png",

  placeholder: "/placeholder.jpg",
  placeholderUser: "/placeholder-user.jpg",
  placeholderSvg: "/placeholder.svg",
  placeholderLogo: "/placeholder-logo.png",
  placeholderLogoSvg: "/placeholder-logo.svg",

  defaultAvatar:
    "https://cdn.prod.website-files.com/6059e212896c7652c5e54c20/67f8d1f098bae77df2ec1064_male-avatar-placeholder.png",
} as const;

export const CONTACT_INFO = {
  phone: "+923277796677",
  email: "support@pakwakeels.pk",
  address: "Okara, Punjab, Pakistan",
  whatsappMessage: "Hello%2C%20I'm%20interested%20in%20legal%20services",
  whatsappUrl:
    "https://wa.me/+923404496677?text=Hello%2C%20I'm%20interested%20in%20legal%20services",
} as const;

export const getImageUrl = (path: string): string => {
  return process.env.NODE_ENV === "production" ? `/static${path}` : path;
};

export const getIconUrl = (name: string): string => {
  return `/icons/${name}.svg`;
};

export const getAssetUrl = (assetKey: keyof typeof IMAGES): string => {
  return IMAGES[assetKey];
};

export type ImageAsset = keyof typeof IMAGES;
