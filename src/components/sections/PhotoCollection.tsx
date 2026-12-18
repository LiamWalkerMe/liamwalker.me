/*
Attributes:

- font and font color
- solid background
- consecutive landscape photos share one tile
- descriptors
- mobile column count and photo order
- thumbnail and full-size sources
- full-screen viewer with keyboard close

Placement props:
- title, collectionNumber, descriptors: collection heading
- folder: image imports from one folder using the collection-image query
- titleFont, fontColor, background: section theme
- altText: optional descriptions keyed by filename
- linkToFullSize: open the fullscreen viewer when clicking a photo

Name photos 1.png, 2.jpg, 3.jpeg, and so on. Filenames that already end
in a number, such as Italy1.jpg, use that same numeric order.

*/

import { useId, type CSSProperties, type ReactNode } from 'react';
import Section, { type SectionProps } from '../Section';
import Image from '../elements/Image';
import styles from './PhotoCollection.module.css';

// Image metadata
export type PhotoCollectionImage = {
  src: string;
  width: number;
  height: number;
};

type NumberedPhoto = PhotoCollectionImage & {
  filename: string;
  number: number;
};
type PhotoTile = [NumberedPhoto] | [NumberedPhoto, NumberedPhoto];

// Section props
export type PhotoCollectionProps = Omit<SectionProps, 'children' | 'title'> & {
  title?: string;
  collectionNumber?: number | string;
  descriptors?: readonly string[];
  folder?: Readonly<Record<string, PhotoCollectionImage>>;
  titleFont?: CSSProperties['fontFamily'];
  fontColor?: CSSProperties['color'];
  altText?: Readonly<Record<string, string>>;
  linkToFullSize?: boolean;
  children?: ReactNode;
};

// Theme variables
type CollectionStyle = CSSProperties & {
  '--font-title'?: CSSProperties['fontFamily'];
  '--photo-color'?: CSSProperties['color'];
};

// Numbered files
function orderPhotos(folder: Readonly<Record<string, PhotoCollectionImage>>) {
  const photos: NumberedPhoto[] = [];

  for (const [path, image] of Object.entries(folder)) {
    const filename = path.slice(path.lastIndexOf('/') + 1);
    const match = filename.match(/(\d+)\.[^.]+$/);
    if (!match) continue;

    const number = Number(match[1]);
    if (Number.isSafeInteger(number))
      photos.push({ ...image, filename, number });
  }

  return photos.sort(
    (first, second) =>
      first.number - second.number ||
      first.filename.localeCompare(second.filename)
  );
}

// Landscape pairs
function groupPhotos(photos: readonly NumberedPhoto[]) {
  const tiles: PhotoTile[] = [];

  for (let index = 0; index < photos.length; index++) {
    const photo = photos[index];
    const next = photos[index + 1];

    if (photo.width > photo.height && next && next.width > next.height) {
      tiles.push([photo, next]);
      index++;
    } else {
      tiles.push([photo]);
    }
  }

  return tiles;
}

// Photo collection
export default function PhotoCollection({
  title = 'Title',
  collectionNumber,
  descriptors = [],
  folder = {},
  titleFont,
  fontColor,
  altText = {},
  linkToFullSize = true,
  children,
  className,
  contentClassName,
  style,
  ...sectionProps
}: PhotoCollectionProps = {}) {
  const titleId = useId();
  const tiles = groupPhotos(orderPhotos(folder));

  // Collection styles
  const collectionStyle: CollectionStyle = {
    '--font-title': titleFont,
    '--photo-color': fontColor,
    ...style,
  };

  // Section classes
  const sectionClasses = [styles.section, className].filter(Boolean).join(' ');
  const contentClasses = [styles.content, contentClassName]
    .filter(Boolean)
    .join(' ');

  return (
    <Section
      aria-labelledby={title ? titleId : undefined}
      reveal="title"
      {...sectionProps}
      className={sectionClasses}
      contentClassName={contentClasses}
      style={collectionStyle}
    >
      {/* Collection heading */}
      <div className={styles.heading}>
        {collectionNumber !== undefined && (
          <p className={styles.collectionNumber}>
            Collection {collectionNumber}
          </p>
        )}
        {title && (
          <h2 className={styles.title} id={titleId}>
            {title}
          </h2>
        )}
        {descriptors.length > 0 && (
          <p className={styles.descriptors}>{descriptors.join(' | ')}</p>
        )}
      </div>

      {/* Photo grid */}
      {tiles.length > 0 && (
        <ol
          className={styles.grid}
          role="list"
          aria-label={title ? `${title} photos` : 'Collection photos'}
        >
          {tiles.map((tile) => {
            const [first, second] = tile;
            const isWide = !second && first.width >= first.height;
            const tileStyle: CSSProperties | undefined = second
              ? {
                  gridTemplateRows: `minmax(0, ${first.height / first.width}fr) minmax(0, ${second.height / second.width}fr)`,
                }
              : isWide
                ? { aspectRatio: `${first.width} / ${first.height}` }
                : undefined;

            return (
              <li
                className={styles.tile}
                key={first.filename}
                style={tileStyle}
              >
                {tile.map((photo) => {
                  const alt =
                    altText[photo.filename] ??
                    [title, `photo ${photo.number}`].filter(Boolean).join(' ');
                  return (
                    <Image
                      key={photo.filename}
                      className={styles.photo}
                      src={photo.src}
                      alt={alt}
                      width={photo.width}
                      height={photo.height}
                      fullscreenOnClick={linkToFullSize}
                    />
                  );
                })}
              </li>
            );
          })}
        </ol>
      )}

      {/* Section content */}
      {children}
    </Section>
  );
}
