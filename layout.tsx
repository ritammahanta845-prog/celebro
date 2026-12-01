import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title:'CELEBRO — Every Celebration, Perfectly Planned.', description:'Discover trusted event professionals across Assam and India.' };
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
