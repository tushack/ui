import JuniorLabsDashboard from './JuniorLabsDashboard';
import './dashboard.css';

export const metadata = {
  title: 'JuniorLabs | Future-Ready Learning for Curious Kids',
  description:
    'Live online coding, AI, logical thinking and public speaking programs for students in Grades 3 to 10.',
  keywords: [
    'JuniorLabs',
    'coding classes for kids',
    'AI classes for children',
    'online learning for students',
    'public speaking for kids',
  ],
  alternates: { canonical: '/dashboard' },
  openGraph: {
    title: 'JuniorLabs | Future-Ready Learning for Curious Kids',
    description:
      'Mentor-led programs that build coding, creativity, confidence and future-ready skills.',
    type: 'website',
  },
  robots: { index: true, follow: true },
};

export default function DashboardPage() {
  return <JuniorLabsDashboard />;
}
