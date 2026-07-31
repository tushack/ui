import StudentDashboard from './StudentDashboard';
import './student-dashboard.css';

export const metadata = {
  title: 'Student Dashboard | JuniorLabs',
  description:
    'Continue lessons, track progress, play educational games and celebrate achievements in the JuniorLabs student dashboard.',
  robots: { index: false, follow: false },
};

export default function StudentDashboardPage() {
  return <StudentDashboard />;
}
