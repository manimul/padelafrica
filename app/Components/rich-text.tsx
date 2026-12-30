import { PortableText } from '@portabletext/react';
import type { PortableTextComponents } from '@portabletext/react';
import { imageUrl } from '~/lib/sanity/getClient';

const components: PortableTextComponents = {
  types: {
    image: ({ value }: any) => {
      const src = imageUrl(value, 1000);
      return src ? <img src={src} alt='' className='w-full my-6' /> : null;
    },
  },
  marks: {
    em: ({ children }) => (
      <em className='text-gray-600 font-semibold'>{children}</em>
    ),
    link: ({ value, children }) => {
      const external = (value?.href || '').startsWith('http');
      return (
        <a
          href={value?.href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          className='underline font-bold hover:text-green-500 transition-colors ease-in-out'
        >
          {children}
        </a>
      );
    },
  },
};

export default function RichText({ value }: { value?: any[] }) {
  if (!value?.length) return null;
  return (
    <>
      {value.map((block: any, i: number) => (
        <PortableText
          key={block._key || i}
          value={[block]}
          components={components}
        />
      ))}
    </>
  );
}
