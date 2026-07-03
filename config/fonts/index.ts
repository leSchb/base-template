import localFont from "next/font/local";

export const sfPro = localFont({
  variable: "--font-sf-pro",
  src: [
    {
      path: "../../assets/fonts/SF-Pro-Display-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../assets/fonts/SF-Pro-Display-Semibold.otf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../assets/fonts/SF-Pro-Display-Medium.otf",
      weight: "500",
      style: "normal",
    },
  ],
});

export const layoutFonts = [sfPro.variable];
