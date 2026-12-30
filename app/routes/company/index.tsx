import TeamPhoto from '~/Components/team-photo';
import { getTeam } from '~/lib/sanity/team';
import { Link, useLoaderData } from 'remix';
import HeroMain from '~/Components/hero-main';
import MetaImg from '~/images/meta-image.png';
import RichText from '~/Components/rich-text';

export async function loader() {
  const [teamMembers, boardMembers] = await Promise.all([
    getTeam('management'),
    getTeam('board'),
  ]);
  return { teamMembers, boardMembers };
}

export const meta = () => {
  return {
    title: 'Padel Africa Company - More Than Sport',
    description:
      'Learn about the people in Padel Africa, who are bringing padel, as a sport, a lifestyle, and a community builder, to Africa, starting with centers in Ghana and Rwanda. Padel is more than sport - it is impact. ',
    keywords:
      'padel, africa, sport, ghana, rwanda, kenya, uganda, community, impact',
    'og:image': `https://www.padelafrica.africa${MetaImg}`,
  };
};

export default function Company() {
  const { teamMembers, boardMembers } = useLoaderData();

  return (
    <>
      <HeroMain
        heading={'Our Company'}
        subtitle={
          'Here you can learn more about our management team and board of directors'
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
            ? teamMembers.map((teamMember: any) => (
                <div
                  key={teamMember._id}
                  className='  p-4  space-y-vw-2-max@md'
                >
                  <TeamPhoto
                    image={teamMember.featureImage}
                    name={teamMember.title}
                  />
                  <h3 className='font-bold'>{teamMember.title} </h3>
                  <p className='font-light uppercase text-xs opacity-75 mb-4'>
                    {teamMember.role}{' '}
                  </p>
                  <div className='text-sm opacity-70  mb-2'>
                    <RichText value={teamMember.overview} />
                  </div>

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
        className='[about]  p-vw-32 bg-gray-100  space-y-vw-6-min@xl '
      >
        <h2 className='text-2xl  font-heading  tracking-widest uppercase  text-slate-900  '>
          Board of Directors
        </h2>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 '>
          {boardMembers?.length > 0
            ? boardMembers.map((boardMember: any) => (
                <div
                  key={boardMember._id}
                  className='   p-4  space-y-vw-2-max@md'
                >
                  <TeamPhoto
                    image={boardMember.featureImage}
                    name={boardMember.title}
                  />
                  <h3 className='font-bold'>{boardMember.title} </h3>
                  <p className='font-light uppercase text-xs opacity-75 mb-4'>
                    {boardMember.boardPosition}{' '}
                  </p>
                  <div className='text-sm opacity-70   mb-2'>
                    <RichText value={boardMember.overview} />
                  </div>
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
    </>
  );
}
