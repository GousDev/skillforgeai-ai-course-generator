import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";
import { Alata } from "next/font/google";
import { Iceland } from "next/font/google";

const alata = Alata({
  subsets: ["latin"],
  weight: "400", // Only one weight is available for Alata
  display: "swap",
});

const iceland = Iceland({
  subsets: ["latin"], // Required subset
  weight: "400", // Iceland only has one weight
});

export const metadata = {
  title: "SkillForge - AI",
  description: "Generate complete courses instantly with the power of AI.",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={alata.className}>{children}</body>
      </html>
    </ClerkProvider>
  );
}
