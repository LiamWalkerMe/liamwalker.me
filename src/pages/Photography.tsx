import type { CSSProperties } from 'react';
import Hero, { type HeroAction } from '../components/sections/Hero';
import PhotoCollection, {
  type PhotoCollectionImage,
} from '../components/sections/PhotoCollection';

const pageStyle = {
  '--font-title': 'Birthstone, sans-serif',
  display: 'contents',
} as CSSProperties;

const heroActions: HeroAction[] = [
  {
    id: 'degrees',
    label: 'See Japan',
    href: '#japan',
    variant: 'outlined',
    buttonColor: '#E29872',
  },
  {
    id: 'photos',
    label: 'See Italy',
    href: '#italy',
    variant: 'outlined',
    buttonColor: '#E29872',
  },
];

const collectionBackground = '#1B0A07';

const budapestPhotos = import.meta.glob<PhotoCollectionImage>(
  '../public/assets/images/Photography/Budapest/*.{png,jpg,jpeg,webp,avif,PNG,JPG,JPEG,WEBP,AVIF}',
  { eager: true, query: '?collection-image', import: 'default' }
);

const copenhagenPhotos = import.meta.glob<PhotoCollectionImage>(
  '../public/assets/images/Photography/Copenhagen/*.{png,jpg,jpeg,webp,avif,PNG,JPG,JPEG,WEBP,AVIF}',
  { eager: true, query: '?collection-image', import: 'default' }
);

const japanPhotos = import.meta.glob<PhotoCollectionImage>(
  '../public/assets/images/Photography/Japan/*.{png,jpg,jpeg,webp,avif,PNG,JPG,JPEG,WEBP,AVIF}',
  { eager: true, query: '?collection-image', import: 'default' }
);

const italyPhotos = import.meta.glob<PhotoCollectionImage>(
  '../public/assets/images/Photography/Italy/*.{png,jpg,jpeg,webp,avif,PNG,JPG,JPEG,WEBP,AVIF}',
  { eager: true, query: '?collection-image', import: 'default' }
);

const laPhotos = import.meta.glob<PhotoCollectionImage>(
  '../public/assets/images/Photography/LA/*.{png,jpg,jpeg,webp,avif,PNG,JPG,JPEG,WEBP,AVIF}',
  { eager: true, query: '?collection-image', import: 'default' }
);
const taheoPhotos = import.meta.glob<PhotoCollectionImage>(
  '../public/assets/images/Photography/Tahoe/*.{png,jpg,jpeg,webp,avif,PNG,JPG,JPEG,WEBP,AVIF}',
  { eager: true, query: '?collection-image', import: 'default' }
);

export default function Photography() {
  return (
    <>
      <div style={pageStyle}>
        <Hero
          id="home"
          title="Photography"
          titleSize="large"
          description="I love to travel and take pictures of things I think look cool. Checkout a curation of my favorites below."
          titleGradient={false}
          fontColor="#FFF5E9"
          background="radial-gradient(circle, #341008 0%, #1B0A07 100%)"
          actions={heroActions}
        />
        <PhotoCollection
          id="budapest"
          collectionNumber="01"
          title="Budapest"
          fontColor="#FFF5E9"
          descriptors={[
            'Hungarian Parliament',
            "Fisherman's Bastion",
            'Danube waterfront',
            'Historic streets',
          ]}
          folder={budapestPhotos}
          background={collectionBackground}
        />
        <PhotoCollection
          id="copenhagen"
          collectionNumber="02"
          title="Copenhagen"
          fontColor="#FFF5E9"
          descriptors={[
            'Nyhavn',
            'Harborfront',
            'Tivoli Gardens',
            'Historic brick streets',
          ]}
          folder={copenhagenPhotos}
          background={collectionBackground}
        />
        <PhotoCollection
          id="japan"
          collectionNumber="03"
          title="Japan"
          fontColor="#FFF5E9"
          descriptors={['Nara', 'Kyoto', 'Tokyo']}
          folder={japanPhotos}
          background={collectionBackground}
        />
        <PhotoCollection
          id="italy"
          collectionNumber="04"
          title="Italy"
          fontColor="#FFF5E9"
          descriptors={[
            'Rome',
            'Florence',
            'Riomaggiore',
            'Lake Como',
            'Venice',
          ]}
          folder={italyPhotos}
          background={collectionBackground}
        />
        <PhotoCollection
          id="la"
          collectionNumber="05"
          title="LA"
          fontColor="#FFF5E9"
          descriptors={[
            'West Hollywood',
            'Petersen Automotive Museum',
            'Erewhon',
            'Griffith Observatory',
          ]}
          folder={laPhotos}
          background={collectionBackground}
        />
        <PhotoCollection
          id="tahoe"
          collectionNumber="06"
          title="Lake Tahoe"
          fontColor="#FFF5E9"
          descriptors={[
            'Mountain roads',
            'Lake Tahoe shoreline',
            'Pine forests',
            'Docks at dusk',
          ]}
          folder={taheoPhotos}
          background={collectionBackground}
        />

      </div>
    </>
  );
}
