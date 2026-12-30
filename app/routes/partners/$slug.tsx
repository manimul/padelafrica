import { useLoaderData, MetaFunction, Link, Links } from 'remix';
import { format, formatDistance, subDays } from 'date-fns';

import { getClient } from '~/lib/sanity/getClient';
import { PortableText } from '@portabletext/react';
import { PortableTextComponents } from '@portabletext/react';
import MetaImg from '~/images/meta-image.png';

import HeroMain from '~/Components/hero-main';
import CTAMail from '~/Components/cta-mail';

const components: PortableTextComponents = {
  marks: {
    link: ({ value, children }) => {
      const target = (value?.href || '').startsWith('http')
        ? '_blank'
        : undefined;
      return (
        <a
          href={value?.href}
          target={target}
          className='underline font-bold hover:text-green-500 transition-colors ease-in-out'
          //rel={target === '_blank' && 'noindex nofollow'}
        >
          {children}
        </a>
      );
    },
  },
};

export async function loader({ params }: { params: any }) {
  // Query for _all_ documents with this slug
  // There could be two: Draft and Published!
  const initialData = await getClient().fetch(
    `*[_type == "partners" && slug.current == $slug]{ _id, title, slug, "featureImage": feature.asset->url, overview, subtitle, extract, ceo, est, market, ceoLinkedin, websiteUrl
  }`,
    { slug: params.slug }
  );

  return { initialData };
}

export const meta: MetaFunction = ({ data = useLoaderData() }) => {
  if (!data) {
    return {
      title: 'Padel Africa Partners - More Than Sport',
      description:
        'Learn about how Padel Africa is bringing padel, as a sport, a lifestyle, and a community builder, to Africa, starting with centers in Ghana and Rwanda. Padel is more than sport - it is impact. ',
      'og:image': `https://www.padel.africa${MetaImg}`,
    };
  }

  let { partner } = data.initialData[0];

  return {
    title: `Padel Africa Partners - ${data.initialData[0].title}`,
    description: data.initialData[0].extract,
    'og:image': data.initialData[0].featureImage,
  };
};

export default function Partner() {
  let { initialData } = useLoaderData();
  let partner = initialData[0];

  return (
    <>
      <HeroMain
        heading={partner.title}
        subtitle={partner.subtitle}
        button1Text='Read about our partner'
        button1To='#partner'
        imgSrc={partner.featureImage}
      ></HeroMain>
      <section
        id='partner'
        className='p-6 md:px-32 flex flex-col md:flex-row  max-w-6xl mx-auto  md:py-24 md:space-x-10   bg-white justify-between text-black '
      >
        <div className='md:w-3/4 space-y-2'>
          <h2 className=' text-lg font-heading uppercase tracking-widest'>
            Overview
          </h2>
          {partner.overview?.length > 0
            ? partner.overview.map((paragraphs: any) => (
                <PortableText
                  key={paragraphs._id}
                  value={[paragraphs]}
                  components={components}
                />
              ))
            : null}
        </div>

        <div className=' bg-gradient-to-r from-slate-800 to-slate-900 text-white px-6 pt-6 pb-8 '>
          <h3 className='text-lg font-heading uppercase tracking-widest text-yellow-500 pb-3'>
            Key Information
          </h3>
          <ul className='space-y-3'>
            <li>
              {' '}
              <h4 className='font-heading uppercase tracking-widest opacity-70'>
                Market
              </h4>{' '}
              <p>{partner.market}</p>
            </li>
            <li>
              {' '}
              <h4 className='font-heading uppercase tracking-widest opacity-70'>
                Established
              </h4>{' '}
              <p>{partner.est}</p>
            </li>
            <li>
              {' '}
              <h4 className='font-heading uppercase tracking-widest opacity-70'>
                CEO
              </h4>{' '}
              <a
                className='underline opacity-75 hover:opacity-100'
                href={partner.ceoLinkedin}
              >
                <p>{partner.ceo}</p>
              </a>
            </li>
            <li>
              {' '}
              <h4 className='font-heading uppercase tracking-widest opacity-70 '>
                Website link
              </h4>{' '}
              <a
                className='underline opacity-75 hover:opacity-100'
                href={partner.websiteUrl}
              >
                {partner.websiteUrl}
              </a>
            </li>
          </ul>
        </div>
      </section>
      <section>
        {' '}
        <CTAMail
          heading='Sign up to the Padel Africa newsletter'
          body='Subscribe and ensure to be among the first to find out about all our updates and special offers.'
          buttonText='Contact Us'
          buttonTo='#contact'
        />
      </section>
    </>
  );
}
