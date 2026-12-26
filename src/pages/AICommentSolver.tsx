import ComingSoon from '../components/sections/ComingSoon';
import Hero, { type HeroAction } from '../components/sections/Hero';

const accentColor = '#B21D2A';
const titleFont = 'Oxanium, sans-serif';

const actions: HeroAction[] = [
  {
    id: 'website-versions',
    label: 'Website Versions',
    href: '/thiswebsite',
    buttonColor: accentColor,
  },
  {
    id: 'version-history',
    label: 'Version History',
    href: '/thiswebsite#version-history',
    buttonColor: accentColor,
    fontColor: '#F1848D',
    variant: 'outlined',
  },
];

export default function AICommentSolver() {
  return (
    <>
      <Hero
        id="home"
        title="AI COMMENT SOLVER"
        titleFont={titleFont}
        titleGradient={false}
        fontColor={accentColor}
        background="radial-gradient(ellipse at center, #2B2E3B 0%, #1B1E27 100%)"
        minHeight="clamp(32rem, 50vw, 45.375rem)"
        description={<p>Description</p>}
        actions={actions}
      />
      <ComingSoon
        titleFont={titleFont}
        background={accentColor}
        paddingY="clamp(3.5rem, 6.9vw, 6.25rem)"
      />
    </>
  );
}
