import "./globals.css";

export const metadata = {
  title: "Shopee Exporter",
  description: "Ferramenta interna para exportação de pedidos Shopee (Open API v2).",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
