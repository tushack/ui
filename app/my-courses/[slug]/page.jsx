import CourseLearningClient from './CourseLearningClient';
import './course-learning.css';

export const metadata = {
  title: 'Course Learning | JuniorLabs',
  description:
    'Continue your JuniorLabs lesson, review lesson notes, track progress and explore related learning games.',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function CourseLearningPage({ params }) {
  const resolvedParams = await params;

  return (
    <CourseLearningClient
      slug={resolvedParams.slug}
    />
  );
}
