import Hero from '../components/sections/Hero';
import SingleImage from '../components/sections/SingleImage';
import YoutubeEmbed from '../components/sections/YoutubeEmbed';

import imageBumperSticker from '../public/assets/images/Zora2024/Promotional/BumperSticker.png';

import imageAnimalProtections from '../public/assets/images/Zora2024/Issues/AnimalProtections.png';
import imageEducation from '../public/assets/images/Zora2024/Issues/Education.jpeg';
import imageEnergy from '../public/assets/images/Zora2024/Issues/Energy.jpeg';
import imageHealthcare from '../public/assets/images/Zora2024/Issues/Healthcare.png';
import imageImmigration from '../public/assets/images/Zora2024/Issues/Immigration.jpeg';
import LeftRightTitle from '../components/sections/LeftRightTitle';
import Carousel, { type CarouselSlide } from '../components/sections/Carousel';

import imageHeadshot from '../public/assets/images/Zora2024/Promotional/Headshot.png';
import imageLogo from '../public/assets/images/Zora2024/Promotional/Logo.png';

import imageAdam from '../public/assets/images/Zora2024/Team/Adam.jpeg';
import imageAthena from '../public/assets/images/Zora2024/Team/Athena.jpeg';
import imageEmma from '../public/assets/images/Zora2024/Team/Emma.jpeg';
import imageJack from '../public/assets/images/Zora2024/Team/Jack.jpeg';
import imageLiam from '../public/assets/images/Zora2024/Team/Liam.jpeg';
import imageWeiam from '../public/assets/images/Zora2024/Team/Weiam.jpeg';
import imageZora from '../public/assets/images/Zora2024/Team/Zora.jpeg';

const carouselSlides: CarouselSlide[] = [
  {
    id: 'zora',
    image: imageZora,
    alt: 'Portrait of Zora',
    title: 'President: Zora',
    description: '',
  },
  {
    id: 'jack',
    image: imageJack,
    alt: 'Portrait of Jack',
    title: 'Vice President: Jack',
    description: '',
  },
  {
    id: 'liam',
    image: imageLiam,
    alt: 'Portrait of Liam',
    title: 'Campaign Manager: Liam',
    description: '',
  },
  {
    id: 'athena',
    image: imageAthena,
    alt: 'Portrait of Athena',
    title: 'Campaign Member: Athena',
    description: '',
  },
  {
    id: 'weiam',
    image: imageWeiam,
    alt: 'Portrait of Weiam',
    title: 'Campaign Member: Weiam',
    description: '',
  },
  {
    id: 'emma',
    image: imageEmma,
    alt: 'Portrait of Emma',
    title: 'Campaign Member: Emma',
    description: '',
  },
  {
    id: 'adam',
    image: imageAdam,
    alt: 'Portrait of Adam',
    title: 'Campaign Member: Adam',
    description: '',
  },
];

export default function ZoraCampaign() {
  return (
    <>
      <Hero
        id="home"
        title="Zora Campaign"
        hideTitle
        fontColor="#ECC38E"
        maxWidth="36rem"
        media={{
          type: 'images',
          images: [
            { src: imageLogo, alt: 'Zora and Jack 2024 campaign logo' },
            { src: imageHeadshot, alt: 'Campaign portrait of Zora and Jack' },
          ],
        }}
        background="radial-gradient(circle, #374aa9 0%, #1d2759 100%)"
        description="This page is archived and listed in the Archived Pages menu. Website created by Liam Walker."
      />

      <YoutubeEmbed
        id="youtube-video"
        title="CAMPAIGN VIDEO"
        videoUrl="https://youtu.be/PzWQqw-5sYs"
        videoTitle="Zora Campaign Video"
        background="#ECC38E"
      />
      <SingleImage
        title="BUMPER STICKER"
        fontColor="#000000"
        id="bumper-sticker"
        src={imageBumperSticker}
        background="#FFFFFF"
        alt="Zora campaign bumper sticker"
      />

      <LeftRightTitle
        id="energy"
        title="ENERGY"
        description="The Zora campaign supports cleaner, more efficient energy. Better power systems can lower costs, improve reliability, and support healthier communities."
        align="left"
        backgroundImage={imageEnergy}
        tintColor="#A22429"
        tintPercent={80}
      />
      <LeftRightTitle
        id="healthcare"
        title="HEALTHCARE"
        description="Healthcare should be easier to afford, easier to understand, and easier to access. Zora supports lower costs, more clinics, clearer pricing, and stronger support for healthcare workers."
        align="right"
        backgroundImage={imageHealthcare}
        tintColor="#A22429"
        tintPercent={80}
      />
      <LeftRightTitle
        id="animal-rights"
        title="ANIMAL RIGHTS"
        description="Animals deserve stronger protections. Zora supports stricter anti-cruelty policies, less harmful testing, and better safeguards for wildlife on land and in the ocean."
        align="left"
        backgroundImage={imageAnimalProtections}
        tintColor="#A22429"
        tintPercent={80}
      />
      <LeftRightTitle
        id="immigration"
        title="IMMIGRATION"
        description="Families seeking safety deserve a fairer and faster process. Zora supports better funding, more staff, and more courts so immigration cases move with less delay and less harm."
        align="right"
        backgroundImage={imageImmigration}
        tintColor="#A22429"
        tintPercent={80}
      />
      <LeftRightTitle
        title="EDUCATION PROGRAM"
        id="education-program"
        description="College and career education should be more reachable for every student. Zora supports more financial aid and targeted help for students who need extra support."
        align="left"
        backgroundImage={imageEducation}
        tintColor="#A22429"
        tintPercent={80}
      />

      <Carousel
        title="MEET THE TEAM"
        id="meet-the-team"
        fontColor="#000000"
        slides={carouselSlides}
        background="radial-gradient(circle, rgba(255, 255, 255, 1) 0%, rgba(255, 230, 231, 1) 100%)"
      />
    </>
  );
}
