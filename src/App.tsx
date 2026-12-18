import type { ComponentType } from 'react';
import Header, { type HeaderNavItem } from './components/sections/Header';
import Hero, { type HeroAction } from './components/sections/Hero';
import Footer, { type ArchivedPage } from './components/sections/Footer';
import SocialButton from './components/elements/SocialButton';
import './styles/global.css';
import ComingSoon from './components/sections/ComingSoon';
import Socials from './pages/Socials';
import ZoraCampaign from './pages/ZoraCampaign';
import SportsMedia from './pages/SportsMedia';
import { sportsArticleRoutes } from './components/sections/SportsMedia/sportsArticles';
import resumeUrl from './public/assets/LiamWalkerResume.pdf';
import { getRoute, notFoundPath } from './routes';
import { socialLinks } from './socialLinks';

// Layout exclusions
const pagesWithoutHeaderAndFooter: readonly ComponentType[] = [
  ZoraCampaign,
  Socials,
  SportsMedia,
  ...sportsArticleRoutes.map(([, { Page }]) => Page),
];

// Brand colors
const brandColorsByPage = new Map([
  ['/', '#002142'],
  ['/CalPoly', '#004022'],
  ['/credentials', '#0D1B2A'],
  ['/miracosta', '#1A3D6D'],
  ['/photography', '#1B0A07'],
  ['/stovesolutions', '#0F8277'],
  ['/thiswebsite', '#3D30A1'],
  [notFoundPath, '#002142'],
]);

// Header links
const headerLinks: HeaderNavItem[] = [
  { id: 'home', label: 'Home', href: '/' },
  {
    id: 'education',
    label: 'Education',
    links: [
      { id: 'miracosta', label: 'MiraCosta', href: '/miracosta' },
      { id: 'CalPoly', label: 'Cal Poly', href: '/CalPoly' },
      { id: 'credentials', label: 'Credentials', href: '/credentials' },
    ],
  },
  {
    id: 'projects',
    label: 'Projects',
    links: [
      { id: 'sports-media', label: 'Sports & Media', href: '/sports-media' },
      { id: 'thiswebsite', label: 'This Website', href: '/thiswebsite' },
      {
        id: 'stovesolutions',
        label: 'Stove Solutions',
        href: '/stovesolutions',
      },
    ],
  },
  { id: 'photography', label: 'Photography', href: '/photography' },
  { id: 'resume', label: 'Resume', href: resumeUrl, target: '_blank' },
];

// Archived pages
const archivedPages: ArchivedPage[] = [
  {
    id: 'zora2024',
    label: 'Zora Campaign',
    href: '/zora2024',
    target: '_blank',
  },
];

// Social buttons
const socialButtons = (
  <>
    <SocialButton platform="socials" href={socialLinks.socials} />
    <SocialButton platform="github" href={socialLinks.github} target="_blank" />
    <SocialButton
      platform="linkedin"
      href={socialLinks.linkedin}
      target="_blank"
    />
  </>
);

// Hero links
const heroActions: HeroAction[] = [
  {
    id: 'degrees',
    label: 'View Associates Degrees',
    href: '/miracosta#associate-degrees',
  },
  {
    id: 'resume',
    label: 'View Resume',
    href: resumeUrl,
    variant: 'outlined',
    target: '_blank',
    rel: 'noopener noreferrer',
  },
];

function HomePreview() {
  return (
    <>
      <Hero
        id="home"
        eyebrow="Computer Science Student at Cal Poly San Luis Obispo"
        title="liamwalker.me"
        actions={heroActions}
      />

      <ComingSoon />
    </>
  );
}

export default function App({ pathname }: { pathname: string }) {
  const { Page = HomePreview, canonicalPath } = getRoute(pathname);
  const showHeaderAndFooter = !pagesWithoutHeaderAndFooter.includes(Page);
  const isNotFound = canonicalPath === notFoundPath;
  const brandColor = brandColorsByPage.get(canonicalPath);

  return (
    <>
      {showHeaderAndFooter && (
        <Header
          overlay={!isNotFound}
          brandColor={brandColor}
          homeHref="/"
          links={headerLinks}
          activeHref={canonicalPath}
          socials={socialButtons}
        />
      )}

      <main>
        <Page />
      </main>

      {showHeaderAndFooter && (
        <Footer
          id="footer"
          brandColor={brandColor}
          homeHref={isNotFound ? '/' : undefined}
          archivedPages={archivedPages}
          socials={socialButtons}
        />
      )}
    </>
  );
}
