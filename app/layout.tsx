import classNames from "classnames";

import { layoutFonts } from "@/config/fonts";
import { layoutMetadata } from "@/config/metadata/layout.metadata";
import type { Metadata } from "next";

import "./styles/reset.css";
import "./styles/sizes.css";
import "./styles/colors.css";
import "./styles/text.css";
import "./styles/utilities.css";
import "./styles/global.css";
import ClientRootLayout from "./client-layout";

export const metadata: Metadata = layoutMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={classNames(...layoutFonts)}>
      <body className={"flex-column body"}>
        <ClientRootLayout>{children}</ClientRootLayout>
      </body>
    </html>
  );
}
