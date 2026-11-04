import type { Metadata } from 'next';
import { Header, Footer } from '@/components/interactive';
import './globals.css';
export const metadata: Metadata = { title: {default:'YLPI — Leadership, learned together.',template:'%s | YLPI'}, description:'Young Leaders Peer Learning Initiative. Pan-African peer learning for inclusive governance.' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body><a className="skip" href="#main">Skip to content</a><Header/><main id="main">{children}</main><Footer/></body></html>; }
