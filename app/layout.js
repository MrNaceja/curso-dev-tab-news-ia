import "./globals.css";

export const metadata = {
  title: "Em construção",
  description: "Clone do TabNews em construção na trilha de IA do curso.dev.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#111111",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
