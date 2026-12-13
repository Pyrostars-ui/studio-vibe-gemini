import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "PyroStars — Studio de projets web",
  description:
    "PyroStars conçoit des sites vitrines et des applications web sur mesure : Next.js, React, Prisma, PostgreSQL.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className="d-flex flex-column min-vh-100">
        <Header />
        <main className="flex-grow-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
