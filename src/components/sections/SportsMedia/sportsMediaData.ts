import ellaPortrait from '../../../public/assets/images/SportsMedia/ProfilePics/Ella.jpeg';
import liamPortrait from '../../../public/assets/images/SportsMedia/ProfilePics/Liam.png';
import type { ChartDatum } from './SportsChart';

// Author data
export type SportsPost = {
  id: string;
  category: string;
  title: string;
  description: string;
  href?: string;
};

export type SportsAuthor = {
  id: string;
  name: string;
  role: string;
  image: string;
  bio?: string;
  posts: readonly SportsPost[];
};

export const sportsAuthors: readonly SportsAuthor[] = [
  {
    id: 'liam-walker',
    name: 'Liam Walker',
    role: 'Staff writer',
    image: liamPortrait,
    bio: 'Liam Walker is a computer science student at Cal Poly. He’s interested in AI and machine learning, and in what online spaces like YouTube comment sections reveal about how people think and talk.',
    posts: [
      {
        id: 'appearance-vs-ability',
        href: '/sports-media/wrestling-topic-1-liam-walker',
        category: 'Wrestling',
        title: 'Appearance vs. Ability: “Why Don’t They Just Model”',
        description:
          'Examined how WWE YouTube comments centered on ring performance while disproportionately objectifying women by appearance.',
      },
      {
        id: 'less-negativity-less-judgment',
        href: '/sports-media/wrestling-topic-2-liam-walker',
        category: 'Wrestling',
        title: 'Less Negativity, Less Judgment?',
        description:
          'Found that lower negativity on women’s WWE matches still masked gendered comparisons and bodily objectification, despite minimal engagement on abusive comments.',
      },
    ],
  },
  {
    id: 'ella-economos',
    name: 'Ella Economos',
    role: 'Staff writer',
    bio: 'Ella Economos is a 4th year Liberal Studies Student at Cal Poly. She is interested in Finance, and also how gender in sports and society can shape the way that female athletes are represented. ',
    image: ellaPortrait,
    posts: [
      {
        id: 'strength-personas-and-gender-norms',
        href: '/sports-media/wrestling-topic-1-ella-economos',
        category: 'Wrestling',
        title: 'Strength, Personas, and Gender Norms: How Do People React?',
        description:
          'Analyzed six wrestling videos’ comments to show audiences prioritized female wrestlers’ looks and gender norms over strength.',
      },
      {
        id: 'too-tough-to-be-ladylike',
        href: '/sports-media/wrestling-topic-2-ella-economos',
        category: 'Wrestling',
        title: 'Too Tough to Be Ladylike: Respectability and Aggression',
        description:
          'Critiqued the double standard penalizing female athletes for aggression, arguing women could be both feminine and competitive.',
      },
    ],
  },
];

export const projectDataUrl =
  'https://docs.google.com/spreadsheets/d/1-Gh022qs94kRQWO4kCEm0OnEKWZ15G6gke0N4VakLqM/edit?usp=sharing';

// Chart colors
const chartColors = {
  green: '#39b771',
  red: '#db4f67',
  yellow: '#dfd05a',
  gray: '#848484',
  orange: '#e18b59',
  purple: '#a071d1',
  blue: '#5795ce',
};

export const womensSentiment = [
  { label: 'Positive', value: 54.1, color: chartColors.green },
  { label: 'Negative', value: 11.8, color: chartColors.red },
  { label: 'Neutral', value: 14.5, color: chartColors.yellow },
  { label: 'Other', value: 16, color: chartColors.gray },
  { label: 'Sexualized', value: 3.7, color: chartColors.orange },
] as const satisfies readonly ChartDatum[];

export const womensThemes = [
  { label: 'Technique or training', value: 0.9, color: chartColors.purple },
  { label: 'Performance or ability', value: 31.7, color: chartColors.red },
  { label: 'Appearance or body', value: 7.8, color: chartColors.orange },
  { label: 'Video or creator', value: 28, color: chartColors.yellow },
  { label: 'Harassment or body shaming', value: 2.1, color: chartColors.green },
  { label: 'Motivation or progress', value: 1.3, color: chartColors.blue },
  { label: 'Unrelated or spam', value: 1.8, color: chartColors.purple },
  { label: 'Other', value: 25.6, color: chartColors.gray },
] as const satisfies readonly ChartDatum[];

export const mensSentiment = [
  { label: 'Positive', value: 34.5, color: chartColors.green },
  { label: 'Negative', value: 31.5, color: chartColors.red },
  { label: 'Neutral', value: 13.5, color: chartColors.yellow },
  { label: 'Other', value: 20.4, color: chartColors.gray },
  { label: 'Sexualized', value: 0.1, color: chartColors.orange },
] as const satisfies readonly ChartDatum[];

export const mensThemes = [
  { label: 'Technique or training', value: 0.9, color: chartColors.purple },
  { label: 'Performance or ability', value: 39.6, color: chartColors.red },
  { label: 'Appearance or body', value: 0.8, color: chartColors.orange },
  { label: 'Video or creator', value: 23.9, color: chartColors.yellow },
  { label: 'Harassment or body shaming', value: 2.2, color: chartColors.green },
  { label: 'Motivation or progress', value: 0.3, color: chartColors.blue },
  { label: 'Unrelated or spam', value: 1.7, color: chartColors.purple },
  { label: 'Other', value: 28.9, color: chartColors.gray },
] as const satisfies readonly ChartDatum[];
