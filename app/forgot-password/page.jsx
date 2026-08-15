import ForgotPasswordClient from './ForgotPasswordClient';
import './forgot-password.css';

export const metadata = {
  title: 'Forgot Password | JuniorLabs',
  description:
    'Reset your JuniorLabs password securely using your registered email address and a one-time verification code.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordClient />;
}
