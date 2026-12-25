import { Gabarito, Onest, Alexandria } from "next/font/google";

export const gabarito = Gabarito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--f-display",
  display: "swap",
});

export const onest = Onest({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--f-body",
  display: "swap",
});

export const alexandria = Alexandria({
  subsets: ["arabic", "latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--f-arabic",
  display: "swap",
});
