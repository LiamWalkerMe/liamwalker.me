import Hero from '../components/sections/Hero';

import LeftRightTitle from '../components/sections/LeftRightTitle';
import imageKaylaLily from '../public/assets/images/StoveSolutions/Intro/KaylaLilly.jpeg';
import imageLiam from '../public/assets/images/StoveSolutions/Intro/Liam.jpeg';
import imageMolly from '../public/assets/images/StoveSolutions/Intro/Molly.jpeg';

import imageFlowchart from '../public/assets/images/StoveSolutions/Carousel/Flowchart.png';
import imageGearRatio from '../public/assets/images/StoveSolutions/Carousel/GearRatio.jpeg';
import imageModifications from '../public/assets/images/StoveSolutions/Carousel/Modifications.jpeg';
import imageProofOfConcept from '../public/assets/images/StoveSolutions/Carousel/ProofOfConcept.jpeg';
import imageStove from '../public/assets/images/StoveSolutions/Carousel/Stove.jpeg';
import imageTempuratureSensor from '../public/assets/images/StoveSolutions/Carousel/TempuratureSensor.jpeg';
import imageTesting from '../public/assets/images/StoveSolutions/Carousel/Testing.jpeg';
import imageWelding from '../public/assets/images/StoveSolutions/Carousel/Welding.jpeg';
import imageWiring from '../public/assets/images/StoveSolutions/Carousel/Wiring.jpeg';

import imageMentor from '../public/assets/images/StoveSolutions/Mentor/ThankYouMentor.png';

import List, { type ListItem } from '../components/sections/List';
import Carousel, { type CarouselSlide } from '../components/sections/Carousel';
import YoutubeEmbed from '../components/sections/YoutubeEmbed';
import SingleImage from '../components/sections/SingleImage';

const listItems: ListItem[] = [
  {
    id: 'design-spec-1',
    title: 'Less Than 800 ppm of Gas',
    description:
      'Through regular use of the product, less than 800 parts per million of gas will leak.',
  },
  {
    id: 'design-spec-2',
    title: 'Emergency Shut Off',
    description:
      'Our product will automatically shut off when gas levels exceed safe amounts.',
  },
  {
    id: 'design-spec-3',
    title: 'Young Child/Pet-Proof',
    description:
      'Our product will render the stove young child/pet-proof so it is safe to leave unattended with young kids and pets.',
  },
  {
    id: 'design-spec-4',
    title: 'App That Monitors the Stove Status',
    description:
      'There will be an app that monitors the status of the gas flowing to the stove and allows the user to shut off the stove.',
  },
  {
    id: 'design-spec-5',
    title: 'Added to Stoves From Production Stage',
    description: '@LIAMWALKERME',
  },
  {
    id: 'design-spec-6',
    title: 'LED Indicator',
    description:
      'The product will have an LED indicator that alerts the user that gas has been shut off.',
  },
  {
    id: 'design-spec-7',
    title: 'Notify the User After it Has Been Shut Off',
    description:
      'The stove will notify the user after it has been shut off and the user can easily reset it.',
  },
];

const carouselSlides: CarouselSlide[] = [
  {
    id: 'placeholder',
    image: imageProofOfConcept,
    alt: 'Placeholder landscape with mountains and a sun',
    title: 'Proof of Concept',
    description:
      'We started with a gas-flow idea, then simplified the design after mentor feedback. That shift led us to focus on heat detection instead.',
  },
  {
    id: 'welding',
    image: imageStove,
    alt: 'Welding for the Stove Solutions project',
    title: 'Our Stove',
    description:
      'After a lot of calls and recycling-yard visits, we found a free stove through Appliance Recycler. It became the base for our full prototype.',
  },
  {
    id: 'testing',
    image: imageModifications,
    alt: 'Stove Solutions prototype during testing',
    title: 'Modifications',
    description:
      'We reworked the stove to improve the look, make it easier to move, and better understand how the internals fit together.',
  },
  {
    id: 'placeholder',
    image: imageGearRatio,
    alt: 'Placeholder landscape with mountains and a sun',
    title: 'Gears',
    description:
      'We designed custom gears for the motor and burner valve. After testing, we flipped the gear sizes to get better torque with less strain on the motor.',
  },
  {
    id: 'welding',
    image: imageWelding,
    alt: 'Welding for the Stove Solutions project',
    title: 'L - Bracket',
    description:
      'Our first 3D-printed mount shifted too much, so we replaced it with a welded L-bracket. That gave the motor a sturdier, more reliable mount.',
  },
  {
    id: 'testing',
    image: imageTempuratureSensor,
    alt: 'Stove Solutions prototype during testing',
    title: 'Thermocouple',
    description:
      'We mounted a thermocouple near the gas nozzle so the system could sense heat quickly without exceeding its temperature limit.',
  },
  {
    id: 'testing',
    image: imageWiring,
    alt: 'Stove Solutions prototype during testing',
    title: 'Electronics',
    description:
      'We connected the Arduino, motor controller, power supply, Bluetooth module, and LED into one working system ready for testing.',
  },
  {
    id: 'testing',
    image: imageFlowchart,
    alt: 'Stove Solutions prototype during testing',
    title: 'Logic',
    description:
      'When the knob turns, the Arduino checks how much the temperature changes over 10 seconds. If the burner is not heating up, the system shuts the stove off.',
  },
  {
    id: 'testing',
    image: imageTesting,
    alt: 'Stove Solutions prototype during testing',
    title: 'Testing',
    description:
      'We tested for gas leaks, shutdown response, app updates, LED alerts, and fit on other stoves. The prototype met the main goals with only minor adjustments needed.',
  },
];

export default function StoveSolutions() {
  return (
    <>
      <Hero
        id="home"
        title=""
        background="#FFFFFF"
        description="BY: MOLLY GLASS, KAYLA O'NEAL, LILLY SWEANEY, AND LIAM WALKER."
      />

      <LeftRightTitle
        id="left-right-title-preview"
        title="Engineering"
        description="A collection of my photography work, showcasing various landscapes and moments captured during my travels."
        align="left"
        backgroundImage={imageMolly}
        tintColor="#0F8277"
        backgroundAlt="A picture of Molly"
        tintPercent={80}
      />
      <LeftRightTitle
        id="left-right-title-preview"
        title="Electronics"
        description="A collection of my photography work, showcasing various landscapes and moments captured during my travels."
        align="right"
        backgroundImage={imageLiam}
        tintColor="#0F8277"
        backgroundAlt="A picture of Liam"
        tintPercent={80}
      />
      <LeftRightTitle
        id="left-right-title-preview"
        title="Electronics"
        description="A collection of my photography work, showcasing various landscapes and moments captured during my travels."
        align="left"
        backgroundImage={imageKaylaLily}
        tintColor="#0F8277"
        backgroundAlt="A picture of Kayla and Lilly"
        tintPercent={80}
      />
      <List
        title="Design Specifications"
        id="list-preview"
        items={listItems}
        itemGradientColor="#0F8277"
        itemColor="#0F8277"
        fontColor="#000000"
      />

      <Carousel
        title="From Concept to Reality"
        id=""
        slides={carouselSlides}
        background="radial-gradient(circle, rgba(15, 130, 119, 0.29) 0%, rgba(15, 130, 119, 1) 100%)"
      />

      <YoutubeEmbed
        id="youtube-video"
        title=""
        videoUrl="https://youtu.be/s_jmXaB-jYE"
        videoTitle="Stove Solutions | Official Presentation"
        background="#ffffff"
      />

      <SingleImage
        title="Our Mentor"
        id="single-image-preview"
        src={imageMentor}
        background="#0F8277"
        alt="Placeholder landscape with mountains and a sun"
      />
    </>
  );
}
