import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Next Assignment",
  description: "Users and Todos App",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>

        <Header />

        <main style={{ minHeight: "80vh", padding: "20px" }}>
          {children}
        </main>

        <Footer />

      </body>
    </html>
  );
}
