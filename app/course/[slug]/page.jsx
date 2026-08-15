import CourseOverviewClient from './CourseOverviewClient';
import CoursePreviewClient from './CoursePreviewClient';
import './course-overview.css';
import './course-preview.css';

export const metadata = {
  title: 'Course Details | JuniorLabs',
  description:
    'Explore JuniorLabs course details, learning outcomes, curriculum, course access and student learning information.',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function CoursePage({ params, searchParams }) {
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;

  const slug = resolvedParams?.slug || 'logical-thinking';

  const showNotPurchased =
    resolvedSearchParams?.purchased === '0' ||
    resolvedSearchParams?.preview === '1' ||
    resolvedSearchParams?.access === 'preview';

  if (showNotPurchased) {
    return <CoursePreviewClient slug={slug} />;
  }

  return <CourseOverviewClient slug={slug} />;
}
