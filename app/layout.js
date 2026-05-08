export const metadata = {
  title: "Dummy Next.js App",
  description: "A dummy Next.js application",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
