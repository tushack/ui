import './globals.css';
import GlobalNotifications from './components/GlobalNotifications';

export const metadata = {
  title: 'Login | JuniorLabs',
  description:
    'Sign in to JuniorLabs to continue a safe, personalized and progress-focused learning journey for children.',
  applicationName: 'JuniorLabs',
  keywords: [
    'JuniorLabs login',
    'kids learning platform',
    'personalized learning for children',
    'safe online learning',
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Login | JuniorLabs',
    description:
      'Continue your child’s safe and personalized learning journey with JuniorLabs.',
    type: 'website',
    siteName: 'JuniorLabs',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  viewportFit: 'cover',
  themeColor: '#ffffff',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}        <GlobalNotifications />
</body>
    </html>
  );
}
