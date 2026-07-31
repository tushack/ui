import GamesClient from './GamesClient';
import './games.css';

export const metadata = {
  title: 'Learning Games | JuniorLabs',
  description:
    'Play interactive JuniorLabs learning games that build logic, reasoning, coding, memory and problem-solving skills.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function GamesPage() {
  return <GamesClient />;
}
