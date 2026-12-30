import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Dinesh J — Engineer Trainee | Software Testing & Automation', description: 'Portfolio of Dinesh J, Electronics & Communication Engineering graduate focused on software testing and browser automation.' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
