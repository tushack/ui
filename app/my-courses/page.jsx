import MyCoursesClient from './MyCoursesClient';
import './my-courses.css';

export const metadata = {
  title: 'My Courses | JuniorLabs',
  description:
    'View enrolled JuniorLabs courses, continue lessons and track learning progress.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function MyCoursesPage() {
  return <MyCoursesClient />;
}
