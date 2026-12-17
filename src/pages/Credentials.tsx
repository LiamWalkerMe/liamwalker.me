import type { CSSProperties } from 'react';
import ComingSoon from '../components/sections/ComingSoon';
import Hero, { type HeroAction } from '../components/sections/Hero';

const heroActions: HeroAction[] = [
  {
    id: 'credentials',
    label: 'View Credentials',
    href: '#credentials',
    buttonColor: '#C9A84C',
  },
];

const pageStyle = {
  '--font-title': 'Notable, sans-serif',
  display: 'contents',
} as CSSProperties;

export default function Credentials() {
  return (
    <>
      <div style={pageStyle}>
        <Hero
          id="home"
          title="Credentials"
          background="radial-gradient(circle, #1B3558 0%, #0D1B2A 100%)"
          titleGradient="linear-gradient(90deg, #C9A84C 0%, #E8D5A3 100%)"
          description="Credentials Descriptions"
          fontColor="#C9A84C"
          actions={heroActions}
        />
        <ComingSoon background="#C9A84C" />
      </div>
    </>
  );
}
