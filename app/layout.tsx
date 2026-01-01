import { Metadata } from "next";
import "react-perfect-scrollbar/dist/css/styles.css";
import "./globals.css";

import RootAppLayout from "./RootAppLayout";

export const metadata: Metadata = {
  title: "Employee Management System (EMS)",
  description: "Employee Management System (EMS)",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <RootAppLayout>{children}</RootAppLayout>
      </body>
    </html>
  );
}
