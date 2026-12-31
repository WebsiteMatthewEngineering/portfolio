import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import AdminButton from "@/components/admin-button";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Matthew Adam",
  description: "Personal portfolio of Matthew Adam",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >


        <Header />


        {children}
        
      <footer className="bg-white w-full flex flex-row justify-center gap-4 sm:gap-8 p-4 pb-10 sm:pb-4 relative">
        <a className="flex flex-col" href="https://www.linkedin.com/in/matthew-adam-wpi/" target="_blank" rel="noopener noreferrer">
          <img className="sm:h-8 h-6 mx-auto" src="/footer/footer-linkedin.png" alt="LinkedIn icon" />
          <p className="sm:text-base text-sm text-center">LinkedIn</p>
        </a>
        <a className="flex flex-col" href="https://github.com/MatthewEngineering" target="_blank" rel="noopener noreferrer">
          <img className="sm:h-8 h-6 mx-auto" src="/footer/footer-github.svg" alt="Github icon" />
          <p className="sm:text-base text-sm text-center">Github</p>
        </a>
        <a className="flex flex-col" href="/MatthewAdamResume.pdf" target="_blank" rel="noopener noreferrer">
          <img className="sm:h-8 h-6 mx-auto" src="/footer/footer-resume.png" alt="Resume icon" />
          <p className="sm:text-base text-sm text-center">Resume</p>
        </a>
        <a className="flex flex-col" href="mailto:matthew.adam@saint-gobain.com" target="_blank" rel="noopener noreferrer">
          <img className="sm:h-8 h-6 mx-auto" src="/footer/footer-email.svg" alt="Email icon" />
          <p className="sm:text-base text-sm text-center">Email</p>
        </a>
        <a className="flex flex-col" href="https://healthcheck.matthewengineering.com" target="_blank" rel="noopener noreferrer">
          <svg className="sm:h-8 h-6 mx-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 12h4l3-8 4 16 3-8h4" />
          </svg>
          <p className="sm:text-base text-sm text-center">Health</p>
        </a>
        <AdminButton />
      </footer>

      </body>
    </html>
  );
}
