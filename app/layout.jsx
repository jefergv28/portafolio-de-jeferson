import { JetBrains_Mono } from "next/font/google";
import { MotionConfig } from "@/components/portfolio/Movimiento";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jetbrainsMono",
});

export const metadata = {
  title: "Jeferson Galvis | Desarrollador Full Stack",
  description: "Portafolio de Jeferson Galvis: aplicaciones web con Python, JavaScript y Java.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={jetbrainsMono.variable}>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
