import CourseDetailsClient from './CourseDetailsClient';
import '../my-courses.css';

export const metadata = {
  title: 'Course Details | JuniorLabs',
  description:
    'View lessons, resources and progress for your JuniorLabs course.',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function CourseDetailsPage({ params }) {
  const resolvedParams = await params;
  return <CourseDetailsClient slug={resolvedParams.slug} />;
}
