import CertificatesClient from './CertificatesClient';
import './certificates.css';

export const metadata = {
  title: 'Certificates | JuniorLabs',
  description:
    'View and review learning certificates earned from completed JuniorLabs courses.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function CertificatesPage() {
  return <CertificatesClient />;
}
