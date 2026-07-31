import CreateAccountForm from './CreateAccountForm';
import './create-account.css';

export const metadata = {
  title: 'Create Account | JuniorLabs',
  description:
    'Create a JuniorLabs account for a safe, personalized and future-ready learning experience for students.',
  keywords: [
    'JuniorLabs create account',
    'student learning account',
    'kids online learning',
    'personalized learning for students',
    'safe learning platform',
  ],
  robots: {
    index: true,
    follow: true,
  },
};

export default function CreateAccountPage() {
  return <CreateAccountForm />;
}
