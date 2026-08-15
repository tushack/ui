import CreateNewPasswordClient from './CreateNewPasswordClient';
import '../password-reset.css';

export const metadata = {
  title: 'Create New Password | JuniorLabs',
  description:
    'Create a secure new password for your JuniorLabs account after completing email and OTP verification.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function CreateNewPasswordPage() {
  return <CreateNewPasswordClient />;
}
