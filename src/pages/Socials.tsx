import { SocialIcon } from '../components/elements/SocialButton';
import List, { type ListItem } from '../components/sections/List';
import { socialColors, socialLinks } from '../socialLinks';

const listItems: ListItem[] = [
  {
    id: 'socials',
    title: 'Website',
    description: 'LIAMWALKER.ME',
    color: socialColors.website,
    icon: <SocialIcon platform="website" badge />,
    href: 'https://liamwalker.me/',
  },
  {
    id: 'linkedin',
    title: 'LinkedIn',
    description: 'LIAMRWALKER',
    color: socialColors.linkedin,
    icon: <SocialIcon platform="linkedin" badge />,
    href: socialLinks.linkedin,
    target: '_blank',
  },
  {
    id: 'github',
    title: 'GitHub',
    description: '@LIAMWALKERME',
    color: socialColors.github,
    icon: <SocialIcon platform="github" badge />,
    href: socialLinks.github,
    target: '_blank',
  },
  {
    id: 'instagram',
    title: 'Instagram',
    description: '@LIAMWALKERME',
    color: socialColors.instagram,
    icon: <SocialIcon platform="instagram" badge />,
    href: 'https://www.instagram.com/liamwalker.me/',
    target: '_blank',
  },
  {
    id: 'youtube',
    title: 'YouTube',
    description: '@LIAMWALKERME',
    color: socialColors.youtube,
    icon: <SocialIcon platform="youtube" badge />,
    href: 'https://www.youtube.com/@liamwalkerme',
    target: '_blank',
  },
];

export default function Socials() {
  return (
    <>
      <List
        id="list-preview"
        items={listItems}
        numbered={false}
        linkMode="row"
        showArrow
      />
      
    </>
  );
}
