import type { CSSProperties } from 'react';
import Hero, { type HeroAction } from '../components/sections/Hero';
import ScrollyTelling, {
  type ScrollyTellingStep,
} from '../components/sections/ScrollyTelling';

import imageLiberalArts from '../public/assets/images/MiraCosta/LiberalArts.png';
import imageComputerScience from '../public/assets/images/MiraCosta/ComputerScience.png';
import imageMathematics from '../public/assets/images/MiraCosta/Mathamatics.png';
import imageCap from '../public/assets/images/MiraCosta/Caps.png';
import imageThrowing from '../public/assets/images/MiraCosta/Throwing.jpg';
import imageWalkingAway from '../public/assets/images/MiraCosta/WalkingAway.jpg';
import imageWalkingTowards from '../public/assets/images/MiraCosta/WalkingTowards.jpg';
import imageDiplomaSeal from '../public/assets/images/MiraCosta/DiplomaSeal.png';

import MultipleImage, {
  type MultipleImageItem,
} from '../components/sections/MultipleImage';
import ChipCollection, {
  type ChipGroup,
} from '../components/sections/ChipCollection';

const heroActions: HeroAction[] = [
  {
    id: 'degrees',
    label: 'See Diplomas',
    href: '#associate-degrees',
    buttonColor: '#0D3B6E',
  },
  {
    id: 'photos',
    label: 'View Photos',
    href: '#graduation-pictures',
    variant: 'outlined',
    buttonColor: '#0D3B6E',
  },
];

const pageStyle = {
  '--font-title': 'ITC Avant Garde Gothic Pro, sans-serif',
  display: 'contents',
} as CSSProperties;

// Chip groups
const chipGroups: ChipGroup[] = [
  {
    id: 'computer-science',
    subtitle: 'Computer Science',
    chips: [
      { id: 'cs-111', label: 'CS 111 - INTRO TO COMPUTER SCI I: JAVA' },
      { id: 'cs-112', label: 'CS 112 - INTRO TO COMPUTER SCI II: JAVA' },
      { id: 'cs-113', label: 'CS 113- BASIC DATA STRUCTURES/ALGORITHMS' },
      { id: 'cs-150', label: 'CS 150 - C++ PROGRAMMING' },
      { id: 'cs-151', label: 'CS 151 - ADVANCED C++ PROGRAMMING' },
      { id: 'cs-220', label: 'CS 220 - COMPUTER ARCH AND ASSEM LANG' },
      { id: 'cs-226', label: 'CS 226 - DISCRETE STRUCTURES' },
    ],
  },
  {
    id: 'mathematics',
    subtitle: 'Mathematics',
    chips: [
      { id: 'math-150', label: 'MATH 150 -  CALCULUS & ANALYTIC GEOMETRY I' },
      { id: 'math-155', label: 'MATH 155 - CALCULUS & ANALYTIC GEOMETRY II' },
      { id: 'math-260', label: 'MATH 260 - CALCULUS & ANALYTIC GEOMETRY III' },
      { id: 'math-265', label: 'MATH 265 - DIFFERENTIAL EQUATIONS' },
      { id: 'math-270', label: 'MATH 270 - LINEAR ALGEBRA' },
    ],
  },
];

const storySteps: ScrollyTellingStep[] = [
  {
    id: 'computerscience',
    image: imageComputerScience,
    alt: 'Picture of a Computer Science Associates Diploma',
    title: 'Computer Science',
    thumbnailSrc : imageDiplomaSeal,
    highlightedTitle: 'Computer Science',
  },
  {
    id: 'mathematics',
    image: imageMathematics,
    alt: 'Picture of a Mathematics Diploma',
    title: 'Mathematics',
    thumbnailSrc: imageDiplomaSeal,
    highlightedTitle: 'Mathematics',
  },
  {
    id: 'liberalarts',
    image: imageLiberalArts,
    alt: 'Picture of a Liberal Arts Associates Diploma',
    title: 'Liberal Arts',
    thumbnailSrc: imageDiplomaSeal,
    highlightedTitle: 'Liberal Arts',
  },
];

const galleryImages: MultipleImageItem[] = [
  {
    id: 'walkingtowards',
    src: imageWalkingTowards,
    alt: 'Two graduates walking towards to the camera',
  },
  {
    id: 'throwing',
    src: imageThrowing,
    alt: 'Two graduates tossing their caps',
  },
  {
    id: 'walkingaway',
    src: imageWalkingAway,
    alt: 'Three graduates walking away from the camera',
  },
  {
    id: 'cap',
    src: imageCap,
    alt: 'Two graduates showing their decorated graduation caps',
  },
];

export default function MiraCosta() {
  return (
    <>
      <div style={pageStyle}>
        <Hero
          id="home"
          title="MiraCosta College"
          background="linear-gradient(90deg, #A5D6EC 0%, #93D6DE 50%, #FDF8F0 100%)"
          description="My journey to earning three associate degrees and transferring to California Polytechnic University San Luis Obispo"
          actions={heroActions}
        />

        <ScrollyTelling
          title="Associates Degrees"
          id="associate-degrees"
          steps={storySteps}
          background="linear-gradient(135deg, #FFFFFF 0%, #93D6DE 100%)"
        />

        <MultipleImage
          title="Graduation Pictures!"
          id="graduation-pictures"
          images={galleryImages}
          background="#FFEBDE"
        />

        <ChipCollection
          title="Major Prep Coursework"
          fontColor="#0D3B6E"
          chipColor="#0D3B6E"
          chipFontColor="#FFFFFF"
          id="major-prep-courses"
          groups={chipGroups}
          background="linear-gradient(45deg, #DAEEF8 0%, #CCE8DC 50%, #FDF8F0 100%)"
        />
      </div>
    </>
  );
}
