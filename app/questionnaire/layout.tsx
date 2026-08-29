import { Newsreader, Inter } from "next/font/google";
import "./questionnaire.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function QuestionnaireLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${newsreader.variable} ${inter.variable}`}>{children}</div>;
}
