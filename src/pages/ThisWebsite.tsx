import type { CSSProperties } from 'react';
import Hero, { type HeroAction } from '../components/sections/Hero';
import ScrollyTelling, {
  type ScrollyTellingStep,
} from '../components/sections/ScrollyTelling';

import imageFigmaApp from '../public/assets/images/Website/Development/FigmaApp.png';
import imageVSCode from '../public/assets/images/Website/Development/VSCode.png';
import imageGitHub from '../public/assets/images/Website/Development/GitHub.png';
import imageFrontPage from '../public/assets/images/Website/Development/FrontPage.png';

import imageChromeIcon from '../public/assets/images/Website/Icons/Chrome.png';
import imageCodeIcon from '../public/assets/images/Website/Icons/Code.png';
import imageFigmaIcon from '../public/assets/images/Website/Icons/Figma.png';
import imageGitHubIcon from '../public/assets/images/Website/Icons/GitHub.png';

import Timeline, { type TimelineItem } from '../components/sections/Timeline';

import imageLocalApp from '../public/assets/images/Website/LocalApp.png';
import imageAWS from '../public/assets/images/Website/AWS.png';
import imageOldGithub from '../public/assets/images/Website/GitHub.png';
import ChipCollection, {
  type ChipGroup,
} from '../components/sections/ChipCollection';

const heroActions: HeroAction[] = [
  {
    id: 'degrees',
    label: 'Development Process',
    href: '#development-process',
    buttonColor: '#1F2B74',
  },
  {
    id: 'photos',
    label: 'Version History',
    href: '#version-history',
    buttonColor: '#1F2B74',
    variant: 'outlined',
  },
];

const pageStyle = {
  '--font-title': 'Black Ops One, sans-serif',
  display: 'contents',
} as CSSProperties;

const storySteps: ScrollyTellingStep[] = [
  {
    id: 'figma',
    image: imageFigmaApp,
    alt: 'Portfolio site designs in Figma',
    title: 'FIGMA',
    thumbnailSrc: imageFigmaIcon,
    description:
      'Each section of the website is hand designed in Figma to have its own look and feel.',
    highlightedTitle: 'FIGMA',
  },
  {
    id: 'vs-code',
    image: imageVSCode,
    alt: 'Portfolio source code in Visual Studio Code',
    title: 'VS CODE',
    thumbnailSrc: imageCodeIcon,
    description:
      'Once the design is finished it gets built in VS Code using React.',
    highlightedTitle: 'VS CODE',
  },
  {
    id: 'github',
    image: imageGitHub,
    alt: 'Portfolio repository on GitHub',
    title: 'GITHUB',
    thumbnailSrc: imageGitHubIcon,
    description:
      'Everything then gets pushed to Github where the page runs on Github Pages and where my custom URL points to.',
    highlightedTitle: 'GITHUB',
  },
  {
    id: 'final-site',
    image: imageFrontPage,
    alt: 'Homepage of the completed portfolio site',
    title: 'FINAL SITE',
    thumbnailSrc: imageChromeIcon,
    description: 'The final site is then up for viewing!',
    highlightedTitle: 'FINAL SITE',
  },
];

const timelineItems: TimelineItem[] = [
  {
    id: 'first',
    image: imageLocalApp,
    alt: 'Local WordPress development app',
    title: 'WORDPRESS',
    description:
      'When I first wanted to get started with web design I was attracted to Wordpress for its friendly user interface. The website was hosted on an old Network Solutions instance that my mother used for her custom domain. The site was extremely slow and made changes difficult to implement and a bad user experience.',
  },
  {
    id: 'second',
    image: imageAWS,
    alt: 'AWS console for the EC2-hosted website',
    title: 'AWS EC2 INSTANCE',
    description:
      'Switching to a dedicated Amazon EC2 instance made the site noticeably faster and taught me how to use a prominent industry tool. However the EC2 instance ended up costing around $20 a month. For a side project I didn’t want to sink that much money into so I looked for ways to cut costs.',
  },
  {
    id: 'third',
    image: imageOldGithub,
    alt: 'GitHub page for an earlier version of the site',
    title: 'LOCAL WORDPRESS',
    description:
      'I landed on running a local Wordpress instance on my computer and having a plugin export the sites as static HTML. GitHub allows users to run sites for free so this cut the bill down to $0! While Wordpress was a great starter site tool I wanted to expand the abilities of my website. I started the search for a better alternative.',
  },
  {
    id: 'fourth',
    image: imageFrontPage,
    alt: 'Homepage of the completed portfolio site',
    title: 'FIGMA → REACT → GITHUB PAGES',
    description:
      'The current version of the site is built on React, which was introduced to at my internship at Epik AI. It handles more complex layouts and animations than anything the previous setups could manage. Using widely accepted industry tools and frameworks helped me build understanding for tools that employers are looking for.',
  },
];

// Chip groups
const chipGroups: ChipGroup[] = [
  {
    id: 'general',
    subtitle: 'GENERAL',
    chips: [
      { id: 'figma', label: 'Figma' },
      { id: 'ui-ux-design', label: 'UI/UX Design' },
      { id: 'responsive-design', label: 'Responsive Design' },
      { id: 'font-awesome', label: 'Font Awesome' },
      { id: 'mobile-first', label: 'Mobile-First' },
      { id: 'css-animation', label: 'CSS Animation' },
    ],
  },
  {
    id: 'frameworks-and-architecture',
    subtitle: 'FRAMEWORKS & ARCHITECTURE',
    chips: [
      { id: 'vite', label: 'Vite' },
      { id: 'react-js', label: 'React.js' },
      { id: 'react-router', label: 'React Router' },
      { id: 'single-page-applications', label: 'Single-Page Applications' },
      {
        id: 'component-based-architecutre',
        label: 'Component Based Architecutre',
      },
    ],
  },
  {
    id: 'design',
    subtitle: 'DESIGN',
    chips: [
      { id: 'git', label: 'Git' },
      { id: 'github', label: 'GitHub' },
      { id: 'npm', label: 'NPM' },
      { id: 'debugging', label: 'Debugging' },
      { id: 'deployment', label: 'Deployment' },
    ],
  },
  {
    id: 'tools-and-workflow',
    subtitle: 'TOOLS & WORKFLOW',
    chips: [
      { id: 'typescript', label: 'TypeScript' },
      { id: 'javascript', label: 'JavaScript' },
      { id: 'css', label: 'CSS' },
      { id: 'html', label: 'HTML' },
    ],
  },
];

export default function ThisWebsite() {
  return (
    <>
      <div style={pageStyle}>
        <Hero
          id="home"
          title={'THIS\nWEBSITE'}
          titleSize="large"
          titleGradient="radial-gradient(circle, #3B50DA 0%, #1F2B74 100%)"
          fontColor="#FFFFFF"
          description="This site has gone through a lot of versions and its always evolving. Building it has been how I've learned most of what I know about development and design."
          actions={heroActions}
          background="conic-gradient(from 180deg at 50% 75%, #CBF5FF 0%, #614DF8 100%)"
          minHeight="clamp(41rem, calc(28rem + 28vw), 64rem)"
          titleShadow={true}
        />

        <ScrollyTelling
          title="DEVELOPMENT PROCESS"
          fontColor="#3D30A1"
          id="development-process"
          steps={storySteps}
          background="radial-gradient(circle, #CBF5FF 0%, #91EAFF 100%)"
          titleShadow={true}
        />

        <Timeline
          title="VERSION HISTORY"
          id="version-history"
          fontColor="#1F2B74"
          items={timelineItems}
          titleShadow={true}
        />

        <ChipCollection
          title="SKILLS"
          fontColor="#CBF5FF"
          id="chips-preview"
          background="radial-gradient(circle, #584BB9 0%, #302677 100%)"
          groups={chipGroups}
          titleShadow={true}
        />
      </div>
    </>
  );
}
