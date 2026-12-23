import "./globals.css";
import Footer from "./components/Footer";
import BgAnimations from "./components/BgAnimations";
import Navbar from "./components/Navbar";

const title = "Shahnawaz Saddam Butt | Full Stack & AI Developer";
const description =
  "Freelance Full Stack Developer building web and mobile apps with Next.js, React Native and Node.js, plus RAG systems, now exploring agentic AI.";

export const metadata = {
  metadataBase: new URL("https://shahnawaz.buttnetworks.com"),
  title,
  description,
  keywords: [
    "Shahnawaz Saddam Butt",
    "Freelance Full Stack Developer",
    "Freelance Web Developer",
    "AI Developer",
    "RAG Developer",
    "Retrieval-Augmented Generation",
    "Agentic AI",
    "AI Agents",
    "Next.js Developer",
    "React Developer",
    "React Native Developer",
    "Node.js Developer",
    "MERN Stack Developer",
    "Python Developer",
    "Butt Networks",
  ],
  authors: [{ name: "Shahnawaz Saddam Butt" }],
  creator: "Shahnawaz Saddam Butt",
  openGraph: {
    title,
    description,
    url: "https://shahnawaz.buttnetworks.com",
    siteName: "Shahnawaz Saddam Butt",
    images: [
      {
        url: "/butt.png",
        width: 800,
        height: 600,
        alt: "Shahnawaz Saddam Butt - Full Stack and AI Developer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/butt.png"],
  },
  icons: {
    icon: "/butt.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Navbar />
        <BgAnimations />
        <main className="relative z-10 isolate">{children}</main>
        <Footer />
      </body>
    </html>
  );
}