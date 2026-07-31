import MoreGamesClient from './MoreGamesClient';
import './more-games.css';

export const metadata = {
  title: 'More Learning Games | JuniorLabs',
  description: 'Explore interactive learning games connected to your JuniorLabs course.',
  robots: { index: false, follow: false },
};

export default async function MoreGamesPage({ params }) {
  const resolvedParams = await params;
  return <MoreGamesClient slug={resolvedParams.slug} />;
}
