import { imageUrl } from '~/lib/sanity/getClient';

export default function TeamPhoto({
  image,
  name,
}: {
  image: any;
  name: string;
}) {
  const src = imageUrl(image, 500);
  return src ? (
    <img
      src={src}
      alt={name}
      className='w-full aspect-square object-cover object-top'
    />
  ) : (
    <div className='w-full aspect-square bg-slate-300' />
  );
}
