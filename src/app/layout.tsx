import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Healthy Paws Pet Clinic | Best Vet in Rajajinagar, Bangalore",
  description: "Trusted pet healthcare in Rajajinagar with experienced veterinarians, advanced diagnostics, vaccinations, grooming, and emergency care.",
  keywords: ["Pet Clinic in Rajajinagar", "Veterinary Clinic Rajajinagar", "Vet Doctor Rajajinagar", "Pet Hospital Bangalore", "Dog Doctor Rajajinagar", "Cat Clinic Bangalore", "Pet Vaccination Rajajinagar", "Pet Grooming Rajajinagar", "Emergency Vet Bangalore"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable}`}>
      <body className="antialiased min-h-screen flex flex-col font-sans bg-white text-dark-gray">
        {children}
      </body>
    </html>
  );
}
