import logoLight from "@/assets/venvi/logo-light.png";
import logoDark from "@/assets/venvi/logo-dark.png";

export interface SitePhoto {
  src: string;
  alt: string;
  page?: string;
}

export const logos = {
  light: { src: logoLight, alt: "Venvi Healthcare" },
  dark: { src: logoDark, alt: "Venvi Healthcare" },
} satisfies Record<string, SitePhoto>;

