import { subscribeAction } from '~/utils/subscribe.server';
import { useLoaderData, MetaFunction, Link, Links } from 'remix';
import { format } from 'date-fns';

import { getClient } from '~/lib/sanity/getClient';
import RichText from '~/Components/rich-text';
import MetaImg from '~/images/meta-image.png';

import HeroMain from '~/Components/hero-main';
import CTAMail from '~/Components/cta-mail';

export const action = subscribeAction;

export async function loader({ params }: { params: any }) {
  // Query for _all_ documents with this slug
  // There could be two: Draft and Published!
  const initialData = await getClient().fetch(
    `*[_type == "news" && slug.current == $slug]{ _id, title, slug, "featureImage": feature.asset->url, overview, publishedDate, extract, meta
  }`,
    { slug: params.slug }
  );

  if (!initialData?.length) throw new Response('Not Found', { status: 404 });

  return { initialData };
}

export const meta: MetaFunction = ({ data }) => {
  if (!data?.initialData?.length) {
    return {
      title: 'Padel Africa News - More Than Sport',
      description:
        'Learn about how Padel Africa is bringing padel, as a sport, a lifestyle, and a community builder, to Africa, starting with centers in Ghana and Rwanda. Padel is more than sport - it is impact. ',
      'og:image': `https://www.padelafrica.africa${MetaImg}`,
    };
  }

  return {
    title: `Padel Africa News - ${data.initialData[0].title}`,
    description: data.initialData[0].meta,
    'og:image': data.initialData[0].featureImage,
  };
};

export default function NewsPost() {
  let { initialData } = useLoaderData();
  let news = initialData[0];
  let postDate = news.publishedDate
    ? 'First published on ' +
      format(new Date(news.publishedDate), 'dd MMMM yyyy')
    : '';

  return (
    <>
      <HeroMain
        heading={news.title}
        subtitle={postDate}
        button1Text='Read the Article'
        button1To='#news'
        imgSrc={news.featureImage}
      ></HeroMain>
      <section
        id='news'
        className='p-6 md:px-32 max-w-4xl mx-auto  md:py-24  space-y-6   bg-white justify-between text-black '
      >
        <RichText value={news.overview} />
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
