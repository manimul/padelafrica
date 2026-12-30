import { Link, useLoaderData } from 'remix';
import HeroMain from '~/Components/hero-main';
import { getClient, urlFor } from '~/lib/sanity/getClient';
import MetaImg from '~/images/meta-image.png';
import { PortableText, PortableTextComponents } from '@portabletext/react';

const components: PortableTextComponents = {
  marks: {
    // Ex. 1: custom renderer for the em / italics decorator
    em: ({ children }) => (
      <em className='text-gray-600 font-semibold'>{children}</em>
    ),

    // Ex. 2: rendering a custom `link` annotation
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

export async function loader() {
  const teamMembers = await getClient().fetch(
    `*[_type == "team" && (myTags[0].value=="management" ||myTags[1].value=="management"  ) ]{ _id, title, boardPosition, myTags, linkedinUrl, overview,role, "featureImage": feature.asset->url
       }`
  );

  const boardMembers = await getClient().fetch(
    `*[_type == "team" && (myTags[0].value=="board" || myTags[1].value=="board"  ) ]{ _id, title, boardPosition, myTags, linkedinUrl, overview,role, "featureImage": feature.asset->url
       }`
  );
  return { teamMembers, boardMembers };
}

export const meta = () => {
  return {
    title: 'Padel Africa Company - More Than Sport',
    description:
      'Learn about the people in Padel Africa, who are bringing padel, as a sport, a lifestyle, and a community builder, to Africa, starting with centers in Ghana and Rwanda. Padel is more than sport - it is impact. ',
    keywords:
      'padel, africa, sport, ghana, rwanda, kenya, uganda, community, impact',
    'og:image': `https://www.padel.africa${MetaImg}`,
  };
};

export default function Company() {
  const { teamMembers, boardMembers } = useLoaderData();

  return (
    <>
      <HeroMain
        heading={'Our Company'}
        subtitle={
          'Here you can learn more our management team and board of directors'
        }
        button1Text={'Learn More About Our Company'}
        button1To={'#company'}
        imgSrc={''}
      />
      <section
        id='company'
        className='[company]  px-vw-32 py-24 bg-white    space-y-vw-6-min@xl '
      >
        <h2 className='text-2xl  font-heading font-black tracking-widest uppercase  text-slate-900  '>
          Management Team
        </h2>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 '>
          {teamMembers?.length > 0
            ? teamMembers?.slice(0, 6).map((teamMember: any) => (
                <div
                  key={teamMember._id}
                  className='  p-4  space-y-vw-2-max@md'
                >
                  <img
                    src={urlFor(teamMember.featureImage).width(500).url()}
                    alt={teamMember.title}
                  />
                  <h3 className='font-bold'>{teamMember.title} </h3>
                  <p className='font-light uppercase text-xs opacity-50 mb-4'>
                    {teamMember.role}{' '}
                  </p>
                  <div className='text-sm opacity-70  mb-2'>
                    {teamMember.overview?.length > 0
                      ? teamMember.overview.map((paragraphs: any) => (
                          <PortableText
                            value={[paragraphs]}
                            components={components}
                          />
                        ))
                      : null}
                  </div>

                  <a
                    className='text-slate-900 dark:text-green-500 underline cursor-pointer'
                    href={teamMember.linkedinUrl}
                  >
                    Linkedin
                  </a>
                </div>
              ))
            : null}
        </div>
      </section>

      <section
        id='news'
        className='[about]  p-vw-32 bg-gray-100  space-y-vw-6-min@xl '
      >
        <h2 className='text-2xl  font-heading  tracking-widest uppercase  text-slate-900  '>
          Board of Directors
        </h2>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 '>
          {boardMembers?.length > 0
            ? boardMembers?.slice(0, 6).map((boardMember: any) => (
                <div
                  key={boardMember._id}
                  className='   p-4  space-y-vw-2-max@md'
                >
                  <img
                    src={urlFor(boardMember.featureImage).width(500).url()}
                    alt={boardMember.title}
                  />
                  <h3 className='font-bold'>{boardMember.title} </h3>
                  <p className='font-light uppercase text-xs opacity-50 mb-4'>
                    {boardMember.boardPosition}{' '}
                  </p>
                  <div className='text-sm opacity-70   mb-2'>
                    {boardMember.overview?.length > 0
                      ? boardMember.overview.map((paragraphs: any) => (
                          <PortableText
                            key={paragraphs._id}
                            value={[paragraphs]}
                            components={components}
                          />
                        ))
                      : null}
                  </div>
                  <a
                    className='text-slate-900 dark:text-green-500 underline cursor-pointer'
                    href={boardMember.linkedinUrl}
                  >
                    Linkedin
                  </a>
                </div>
              ))
            : null}
        </div>
      </section>
    </>
  );
}
