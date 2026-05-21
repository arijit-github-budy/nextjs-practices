import LanguageSwitcher from "../components/LanguageSwitcher";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html>
      <body>
        <LanguageSwitcher />
        {children}
      </body>
    </html>
  );
}
