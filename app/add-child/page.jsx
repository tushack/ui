import AddChildClient from './AddChildClient';
import './add-child.css';

export const metadata = {
  title: 'Add New Child | JuniorLabs',
  description:
    'Create a JuniorLabs child profile with grade, date of birth, school and avatar details.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AddChildPage() {
  return <AddChildClient />;
}
