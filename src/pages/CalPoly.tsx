import type { CSSProperties } from 'react';
import ComingSoon from '../components/sections/ComingSoon';
import Hero, { type HeroAction } from '../components/sections/Hero';

const heroActions: HeroAction[] = [
  {
    id: 'degrees',
    label: 'See Diplomas',
    href: '#diplomas',
    buttonColor: '#C9921B',
  },
  {
    id: 'photos',
    label: 'View Photos',
    variant: 'outlined',
    href: '#photos',
    buttonColor: '#C9921B',
    fontColor: '#FFFFFF',
  },
];

const pageStyle = {
  '--font-title': 'Abolition, italic, sans-serif',
  display: 'contents',
} as CSSProperties;

export default function CalPoly() {
  return (
    <>
      <div style={pageStyle}>
        <Hero
          id="home"
          title="California Polytechnic State University, San Luis Obispo"
          titleGradient={false}
          fontColor="#FFFFFF"

          background="linear-gradient(45deg, #008044 51%, #004022 100%), linear-gradient(-45deg, #008044 51%, #004022 100%)"

          description="Cal Poly Description"

          actions={heroActions}
        />
        <ComingSoon background="#C9921B" />
      </div>
    </>
  );
}
