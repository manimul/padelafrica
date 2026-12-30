import TeamPhoto from '~/Components/team-photo';
import { getTeam } from '~/lib/sanity/team';
import { subscribeAction } from '~/utils/subscribe.server';
import {
  Form,
  Link,
  LoaderFunction,
  useLoaderData,
  ActionFunction,
} from 'remix';
import { Meta } from 'remix';
import heroImg from '../images/padel-hero.jpg';
import BgImg from '~/images/web-bg.jpg';
import MetaImg from '~/images/meta-image.png';

import { getFilms, Film } from '~/api/films';
import CTA from '~/Components/cta';
import Hero from '~/Components/hero';
import Info from '~/Components/info';
import infoImg from '../images/about-pa.jpg';
import { getClient } from '~/lib/sanity/getClient';
import {
  PortableText,
  PortableTextTypeComponent,
  PortableTextComponentsProvider,
} from '@portabletext/react';
import Contact from '~/Components/contact';

// loader() must be async!
export async function loader() {
  const aboutText = await getClient().fetch(
    `*[_type == "sections" && slug.current == "about-padel-africa" ]{ _id, title, overview, "featureImage": feature.asset->url
   }`
  );

  const [teamMembers, boardMembers] = await Promise.all([
    getTeam('management'),
    getTeam('board'),
  ]);
  return { aboutText, teamMembers, boardMembers };
}

// Server Side
//export const loader: LoaderFunction = async ({ request }) => {
//const url = new URL(request.url);
//const title = url.searchParams.get('title');
//return getFilms(title);
//};

export const meta = () => {
  return {
    title: 'Padel Africa - More Than Sport',
    description:
      'Padel Africa is bringing padel, as a sport, a lifestyle, and a community builder, to Africa, starting with centers in Ghana and Rwanda. Padel is more than sport - it is impact. ',
    keywords: 'padel, africa, sport, ghana, rwanda, kenya, uganda, community',
    'og:image': `https://www.padelafrica.africa${MetaImg}`,
  };
};

// Client Side

export const action = subscribeAction;
export default function Index() {
  const { teamMembers, boardMembers } = useLoaderData();
  const darkMode = false;

  const myPortableTextComponents = {
    types: {
      image: (value: any) => (
        <img src={value.asset} key={value._id} className={value.asset}></img>
      ),
    },
  };
  //const films = useLoaderData<Film[]>();
  return (
    <div
      style={{
        backgroundImage: ` ${
          darkMode
            ? ' linear-gradient(to right, rgba(255, 255, 255,1)'
            : ' linear-gradient(to right, rgba(15, 23, 42,1)'
        }     , rgba(255, 255, 255, 0.1)),url('${heroImg}')`,
      }}
      className='text-slate-900 dark:text-white  bg-cover bg-fixed md:-mt-28  '
    >
      <Hero
        heading='Padel has taken Europe by storm. Now it’s time to bring it to Africa.
        '
        body='Using our extensive knowledge of Africa and business development, we aim to provide Padel, as a sport and a community enabler, to Ghana, Kenya, Nigeria and other Sub Saharan countries.
        '
        button1Text='Learn More'
        button1To='#about'
        button2Text='Want to Partner?'
        button2To='#about'
        imgSrc=''
      />

      <Info flow='left' />
      <CTA
        heading='Are you interested in partnering with the Number 1 African Padel company?'
        body='At this very early stage in our development we are interested in finding partners from all sectors to investigate partnership possibilities. If this sounds like you - get in touch.'
        buttonText='Contact Us'
        buttonTo='#contact'
      />

      <section
        id='management'
        className='[about] mt-20  p-vw-32 bg-white  dark:bg-slate-900 text-center space-y-vw-6-min@xl '
      >
        <h2 className='text-2xl  font-heading font-black tracking-widest uppercase  text-slate-900 dark:text-white '>
          Management Team
        </h2>

        <div className='grid grid-cols-2 md:grid-cols-4 gap-6 '>
          {teamMembers?.length > 0
            ? teamMembers.map((teamMember: any) => (
                <div
                  key={teamMember._id}
                  className='hover:shadow-2xl hover:scale-105 hover:font-bold cursor-pointer  p-4  space-y-vw-2-max@md'
                >
                  <TeamPhoto
                    image={teamMember.featureImage}
                    name={teamMember.title}
                  />
                  <h3 className='font-bold'>{teamMember.title} </h3>
                  <p className='font-light uppercase text-xs opacity-75 mb-4'>
                    {teamMember.role}{' '}
                  </p>

                  {teamMember.linkedinUrl ? (
                    <a
                      className='text-slate-900 dark:text-green-500 underline cursor-pointer'
                      href={teamMember.linkedinUrl}
                    >
                      Linkedin
                    </a>
                  ) : null}
                </div>
              ))
            : null}
        </div>
      </section>

      <section
        id='board'
        className='[about]  p-vw-32 bg-gray-100  dark:bg-slate-800 text-center space-y-vw-6-min@xl '
      >
        <h2 className='text-2xl  font-heading  tracking-widest uppercase  text-slate-900 dark:text-white '>
          Board of Directors
        </h2>

        <div className='grid grid-cols-2 md:grid-cols-4 gap-6 '>
          {boardMembers?.length > 0
            ? boardMembers.map((boardMember: any) => (
                <div
                  key={boardMember._id}
                  className='hover:shadow-2xl hover:scale-105 hover:font-bold cursor-pointer  p-4  space-y-vw-2-max@md'
                >
                  <TeamPhoto
                    image={boardMember.featureImage}
                    name={boardMember.title}
                  />
                  <h3 className='font-bold'>{boardMember.title} </h3>
                  <p className='font-light uppercase text-xs opacity-75 mb-4'>
                    {boardMember.boardPosition}{' '}
                  </p>
                  {boardMember.linkedinUrl ? (
                    <a
                      className='text-slate-900 dark:text-green-500 underline cursor-pointer'
                      href={boardMember.linkedinUrl}
                    >
                      Linkedin
                    </a>
                  ) : null}
                </div>
              ))
            : null}
        </div>
      </section>

      <section
        id='contact'
        className='[contact]  bg-slate-900   space-x-10   p-vw-32  space-y-10 md:space-x-10 flex flex-col  text-white '
      >
        <div className='  m-auto  text-center m space-y-vw-6-min@xl md:w-1/2 '>
          <h2 className='text-2xl  font-heading  tracking-widest uppercase  text-transparent bg-clip-text bg-gradient-to-br from-green-300  via-green-500 to-yellow-400 '>
            Contact Us
          </h2>
          <p className='base'>
            If you are an investor, a potential partner or anyone interested in
            learning more about Padel Africa, you can reach us directly with the
            following details.
          </p>
          <div className=' space-x-vw-4-min@xl  md:inline-flex justify-between text-slate-900'>
            <a
              href='mailto:hello@padelafrica.africa'
              className='py-vw-4-min@xl-max@2xl px-vw-4-min@xl-max@2xl bg-gradient-to-br from-green-300   to-yellow-400 font-heading uppercase tracking-widest  hover:bg-gradient-to-tl hover:scale-105 shadow-2xl'
            >
              Email Us
            </a>
            <a
              href='tel:0046739787764'
              className=' py-vw-4-min@xl-max@2xl px-vw-4-min@xl-max@2xl bg-gradient-to-br from-white   to-gray-200 font-heading uppercase tracking-widest  hover:bg-gradient-to-tl hover:scale-105 shadow-2xl'
            >
              Telephone
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
