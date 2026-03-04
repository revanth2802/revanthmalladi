import "./globals.css";

export const metadata = {
  title: "Revanth Malladi | Software Engineer & AI Developer",
  description:
    "Portfolio of Revanth Malladi — Software Engineer specializing in AI/ML, RAG systems, distributed architectures, and full-stack development. MS in Software Engineering from SJSU.",
  keywords:
    "Revanth Malladi, Software Engineer, AI Developer, Machine Learning, RAG, Portfolio",
  authors: [{ name: "Revanth Malladi" }],
  openGraph: {
    title: "Revanth Malladi | Software Engineer & AI Developer",
    description:
      "Building intelligent systems at the intersection of AI and software engineering.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
