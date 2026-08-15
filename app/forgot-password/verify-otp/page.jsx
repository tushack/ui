import VerifyOtpClient from './VerifyOtpClient';
import '../password-reset.css';

export const metadata = {
  title: 'Verify OTP | JuniorLabs',
  description:
    'Securely verify the one-time password sent to your registered email to continue resetting your JuniorLabs password.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function VerifyOtpPage() {
  return <VerifyOtpClient />;
}
