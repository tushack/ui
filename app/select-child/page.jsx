import SelectChildClient from './SelectChildClient';
import './select-child.css';

export const metadata = {
  title: 'Select Child Account | JuniorLabs',
  description:
    'Choose a JuniorLabs child profile to securely continue learning or add another child account.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function SelectChildPage() {
  return <SelectChildClient />;
}
