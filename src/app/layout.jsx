import '../styles/globals.css';
import Navbar from '../components/Navbar';

export const metadata = {
  title: 'Dashboards',
  description: '5 dashboards demo with Next.js, Tailwind, MUI, Recharts and GSAP'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="p-6">{children}</main>
      </body>
    </html>
  );
}
