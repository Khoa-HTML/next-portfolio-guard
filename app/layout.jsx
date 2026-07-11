export const metadata = {
  title: "Model Portfolio Guard",
  description: "Fake agencies reuse models' pictures. Check where yours are being used.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ font: "16px/1.6 system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
