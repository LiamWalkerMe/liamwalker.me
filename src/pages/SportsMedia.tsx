import SportsMediaSections from '../components/sections/SportsMedia/SportsMediaSections';
import { sportsAuthors } from '../components/sections/SportsMedia/sportsMediaData';

export default function SportsMedia() {
  return <SportsMediaSections authors={sportsAuthors} />;
}
