import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Ninon Lefebvre — CV Développeuse",
    description:
        "CV en ligne de Ninon Lefebvre, étudiante en BUT Informatique à l'IUT de Lens.",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="fr">
        <head>
            <link
                rel="preload"
                as="image"
                href="/cv-nextjs/photo_cv.webp"
                fetchPriority="high"
            />
        </head>
        <body className="min-h-screen bg-stone-100 text-[#67645e] antialiased transition-colors dark:bg-stone-950 dark:text-stone-100">
        {children}
        </body>
        </html>
    );
}