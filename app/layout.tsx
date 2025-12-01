import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NextGram",
  description: "A sample Next.js app showing dynamic routing with modals as a route.",
};

export default function RootLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode;
  modal: React.ReactNode;
}>) {
  return (
    <html>
      <body>
        {children}
        {modal}
        <div id="modal-root" />
      </body>
    </html>
  );
}
