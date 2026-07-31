import SettingsClient from './SettingsClient';
import './settings.css';

export const metadata = {
  title: 'Settings | JuniorLabs',
  description:
    'Manage your JuniorLabs profile, notifications, password, child accounts and app preferences.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function SettingsPage() {
  return <SettingsClient />;
}
