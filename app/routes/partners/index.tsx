import { Link, useLoaderData } from 'remix';
import HeroMain from '~/Components/hero-main';
import { getClient, imageUrl } from '~/lib/sanity/getClient';
import MetaImg from '~/images/meta-image.png';
import { PortableText } from '@portabletext/react';
import Button from '~/Components/button';

export async function loader() {
  const partners = await getClient().fetch(
    `*[_type == "partners" && defined(slug.current)] { _id, title, slug, "featureImage": feature.asset->url, overview, extract
         }`
  );
  return { partners };
}
export const meta = () => {
  return {
    title: 'Padel Africa Partners - More Than Sport',
    description:
      'Learn about how our partners are helping Padel Africa in bringing padel, as a sport, a lifestyle, and a community builder, to Africa, starting with centers in Ghana and Rwanda. Padel is more than sport - it is impact. ',
    keywords:
      'padel, africa, sport, ghana, rwanda, kenya, uganda, community, impact',
    'og:image': `https://www.padelafrica.africa${MetaImg}`,
  };
};

export default function Partners() {
  const { partners } = useLoaderData();
  return (
    <>
      <HeroMain
        heading={'Our Partners'}
        subtitle={
          'We are dependent upon the support of a number of excellent partnerships'
        }
        button1Text={'Learn More About Our Partners'}
        button1To={'#partners'}
        imgSrc={''}
      />
      <section
        id='partners'
        className='py-12 max-w-screen-lg  mx-auto  px-4 md:px-0 bg-white  text-black '
      >
        <div className='grid grid-cols-1 md:grid-cols-2 gap-1 '>
          {partners?.length > 0
            ? partners.map((news: any) => (
                <div
                  key={news._id}
                  className='flex flex-col md:flex-row group w-full   bg-white rounded-lg border border-gray-200 shadow-md dark:bg-slate-900 dark:border-slate-700 hover:-translate-y-1  transition ease-in-out'
                >
                  <Link
                    className='overflow-hidden  w-full md:w-1/2  '
                    to={news.slug.current}
                  >
                    <img
                      className='rounded-l-lg w-full object-cover h-56  group-hover:scale-110 transition ease-in-out  '
                      src={imageUrl(news.featureImage, 500)}
                      alt={news.title}
                    />
                  </Link>
                  <div className='p-5 flex flex-col w-full md:w-1/2  '>
                    <Link to={news.slug.current}>
                      <h5 className=' text-2xl font-heading tracking-tight text-gray-900 dark:text-white '>
                        {news.title}
                      </h5>
                    </Link>
                    <p className='mb-3 font-normal text-gray-700 dark:text-gray-400 flex-grow'>
                      {news.extract?.length > 0 ? news.extract : null}
                    </p>

                    <Button to={news.slug.current} title='Read More' />
                  </div>
                </div>
              ))
            : null}
        </div>
      </section>
    </>
  );
}
