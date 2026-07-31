import ParentZoneClient from './ParentZoneClient';
import './parent-zone.css';

export const metadata = {
  title: 'Parent Zone | JuniorLabs',
  description:
    'Monitor children’s learning progress, weekly activity and parental controls in JuniorLabs.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function ParentZonePage() {
  return <ParentZoneClient />;
}
