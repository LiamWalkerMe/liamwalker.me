import type { CSSProperties } from 'react';
import ComingSoon from '../components/sections/ComingSoon';
import Hero from '../components/sections/Hero';
import type { ChipGroup } from '../components/sections/ChipCollection';
import ChipCollection from '../components/sections/ChipCollection';

const pageStyle = {
  '--font-title': 'Abolition, italic, sans-serif',
  display: 'contents',
} as CSSProperties;

const chipGroups: ChipGroup[] = [
  {
    id: 'computer-science',
    subtitle: 'Computer Science',
    chips: [
      { id: 'csc-2050', label: 'CSC 2050 - System Software Mechanics' },
      { id: 'csc-3000', label: 'CSC 3000 - Transfer Orientation Workshop' },
      { id: 'csc-3001', label: 'CSC 3001 - Modern Application Development' },
      { id: 'csc-3100', label: 'CSC 3100 - Software Engineering' },
      { id: 'csc-3300', label: 'CSC 3300 - Programming Languages' },
      { id: 'csc-3449', label: 'CSC 3449 - Algorithms and Complexity' },
      { id: 'csc-3201', label: 'CSC 3201 - Introduction to Computer Security' },
      { id: 'csc-4553', label: 'CSC 4553 - Introduction to Operating Systems' },
      { id: 'csc-4610', label: 'CSC 4610 - Fundamentals of Machine Learning' },
      { id: 'csc-4620', label: 'CSC 4620 - Foundations and Applications of Deep Learning' },
      { id: 'csc-4460', label: 'CSC 4460 - Senior Project' },
      { id: 'csc-4880', label: 'CSC 4880 - Artificial Intelligence' },
    ],
  },
  {
    id: 'mathematics-datascience',
    subtitle: 'Mathematics & Data Science',
    chips: [
      { id: 'data-3301', label: 'DATA 3301 - Introduction to Data Science' },
      { id: 'math-2621', label: 'MATH 2621 - Introduction to Mathematical Optimization' },
    ],
  },
];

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
        />

        <ChipCollection
                  title="Major Prep Coursework"
                  fontColor="#000000"
                  chipColor="#000000"
                  chipFontColor="#FFFFFF"
                  id="major-prep-courses"
                  groups={chipGroups}
                  background="linear-gradient(45deg, #FFD571 0%, #FFE4A5 100%)"
                />

        <ComingSoon background="#C9921B" fontColor="#FFFFFF" />
      </div>
    </>
  );
}
