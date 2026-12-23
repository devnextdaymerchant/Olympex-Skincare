import { Archivo, Inter } from "next/font/google";

/** Display face. The width axis is what lets headlines match the wide OLYMPEX lettering. */
const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo", axes: ["wdth"], display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

/** Goes on <html> in every root layout. */
export const fontVariables = `${archivo.variable} ${inter.variable}`;
