import { ActionFunction, Form, useActionData, Link, Meta } from 'remix';
import ReactPlayer from 'react-player';

import CTA from '~/Components/cta';
import Hero from '~/Components/campaign-hero';
import BgImg from '~/images/web-bg.jpg';
import Facts from '~/Components/facts';
import MetaImg from '~/images/meta-image.png';

export let action: ActionFunction = async ({ request }) => {
  let formData = await request.formData();
  let email = formData.get('email');
  let name = formData.get('name');
  let company = formData.get('company');
  let event = formData.get('event');

  //process.env.CONVERTKIT_KEY = 'lGf6kOnFOOC-YOikZD_YPw';

  const API_KEY = 'lGf6kOnFOOC-YOikZD_YPw';
  const FORM_ID = '3022054';
  const API = 'https://api.convertkit.com/v3/';

  let res = await fetch(`${API}/forms/${FORM_ID}/subscribe`, {
    method: 'post',
    body: JSON.stringify({
      email: email,
      first_name: name,
      fields: { company: company, event: event },
      api_key: API_KEY,
    }),
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });

  //console.log({ email }, { name }, { company });
  return res.json();
};

export const meta = () => {
  return {
    title: 'Join Padel Africa - More Than Sport',
    description:
      'Learn about how you can join Padel Africa in bringing padel, as a sport, a lifestyle, and a community builder, to Africa, starting with centers in Ghana and Rwanda. Join Padel Africa in proving that padel is more than sport - it is impact. ',
    keywords:
      'padel, africa, investment, sport, ghana, rwanda, kenya, uganda, community',
    'og:image': `https://www.padel.africa${MetaImg}`,
  };
};

export default function JoinUs() {
  let actionData = useActionData();
  let state: 'idle' | 'success' | 'error' = actionData?.subscription
    ? 'success'
    : actionData?.error
    ? 'error'
    : 'idle';
  const darkMode = false;

  return (
    <>
      <div
        style={{
          backgroundImage: ` url('${BgImg}')`,
        }}
        className='text-slate-900 -mt-32 dark:text-white  md:bg-fixed md:bg-center bg-[center_right_-17rem]  md:bg-cover   '
      >
        <Hero
          heading='What happens when the fastest sport meets the fastest continent?
            '
          body='Join Us to Find out
            '
          button1Text='Learn More'
          button1To='#about'
          button2Text='Want to Partner?'
          button2To='#about'
          imgSrc=''
        />
      </div>
      <section className='my-auto bg-white md:p-32 py-12 px-3 flex md:flex-row flex-col justify-between text-black '>
        <div className='md:w-1/2 px-8 space-y-4'>
          <h1 className='text-2xl  font-heading font-black tracking-widest uppercase  '>
            Join Padel Africa
          </h1>
          <div className='space-y-2 '>
            <p>
              So, what happens when the fastest growing sport meets the fastest
              growing continent? Incredible, exciting, life changing things of
              course. Especially if you are one of the canny people sharp enough
              to get involved early.{' '}
            </p>
            <p>
              This is an opportunity to be a part of a transformative journey.
              To be a part of the process of bringing a new sport and lifestyle
              activity to an entire continent.
            </p>
            <h2 className='font-heading text-2xl'>
              Some background information
            </h2>
            <p>
              Padel has seen incredible growth in Europe over the last decade.
              The ease of play has enabled padel to scale and mature faster than
              any other sport. So much so that it is planned to be an exhibition
              sport at the Olympics 2024 and potentially an olympic sport in
              2028.
            </p>
            <p className='font-bold'>
              Padel Africa is a company that is prepared and committed to
              bringing the sport to Africa.
            </p>
            <p>
              Backed by Nordic-African venture capital company{' '}
              <a className='underline font-bold' href='https://bambwagroup.com'>
                Bambwa Group
              </a>
              , and led by their founder and CEO, Michael Mathiesen, Padel
              Africa was founded in 2021 in partnership with two of
              Scandinavia's largest padel businesses - Sweden's{' '}
              <a
                className='underline font-bold'
                href='https://www.padeltotal.se/'
              >
                Padel Total
              </a>{' '}
              and Denmark's{' '}
              <a
                className='underline font-bold'
                href='https://sportyfriends.com/en/home'
              >
                Sportyfriends
              </a>{' '}
              (Owners of the{' '}
              <a
                className='underline font-bold'
                href='https://www.padeliq.io/da'
              >
                Padel iQ
              </a>{' '}
              software).
            </p>
            <p>
              With partners on the ground in Ghana, Kenya, Rwanda, Liberia and
              several other African nations, Padel Africa is perfectly placed to
              lead the charge of pioneering padel across Africa.
            </p>
            <h2 className='font-heading text-2xl'>What do we want from you?</h2>
            <p className='font-bold italic'>
              We are looking for investors eager to be a part of an exciting and
              groundbreaking investment, and are continually putting on webinars
              and presentations to share information to interested parties.
            </p>
            <p>If you are interested in joining a presentation get in touch.</p>
          </div>
          <h2 className='font-heading text-2xl'>
            {' '}
            You can watch all our past webinar events here:
          </h2>

          <span className='block mt-6'>
            🇳🇴 Norwegian webinar with Håkan Tollefsen (Acenta - House of Padel)
            - 25th January
          </span>
          <ReactPlayer url='https://fb.watch/iL4n5veyiX/' controls />
          <span className='block mt-6'>
            🇩🇰 Danish webinar with Frederik Bentler (Formand - Dansk Padel
            Forbund) - 19th January
          </span>
          <ReactPlayer url='https://fb.watch/iL5dtZ8XDq/' controls />
          <span className='block mt-6'>
            🇸🇪 Swedish webinar with Erik Andersson (VD - PadelTotal) - 18th
            January
          </span>
          <ReactPlayer url='https://fb.watch/iL5eYfUUuh/' controls />
        </div>
        <aside id='events' className='bg-gray-50 md:w-2/5 h-fit   space-y-2   '>
          <div className='p-8'>
            <h2 className='text-2xl font-heading pb-4'>Events</h2>
            <ul className='space-y-3 text-xs '>
              <li className='line-through opacity-50'>
                <strong>Online webinar - The Global Rise of Padel</strong> - 8th
                November -
                <a
                  className='underline bold'
                  href='https://www.crowdcast.io/e/the-rapid-global-rise-of/register?utm_source=profile&utm_medium=profile_web&utm_campaign=profile
                  '
                >
                  Register here
                </a>
              </li>
              <li className='line-through opacity-50'>
                <strong>Online webinar </strong> - 23rd August -
                <a
                  className='underline bold'
                  href='https://www.eventbrite.com/x/when-the-fastest-growing-sport-meets-the-fastest-growing-continent-tickets-400567747917'
                >
                  Register on Eventbrite
                </a>
              </li>
              <li className='line-through opacity-50'>
                <strong>Stockholm Padel Expo 2022 </strong> - 16th - 18th
                September -{' '}
                <a className='underline bold' href='mailto:hakan@bambwa.com'>
                  Email for details
                </a>
              </li>
              <li className='line-through opacity-50'>
                <strong>Nordic Webinar Tour </strong> - 18th January 8pm CET -
                🇸🇪 Swedish webinar with Erik Andersson (VD - PadelTotal) -{' '}
                <a
                  className='underline bold'
                  href='https://www.linkedin.com/video/event/urn:li:ugcPost:7019647979045142528/'
                >
                  Linkedin
                </a>{' '}
                |{' '}
                <a href='https://fb.me/e/2DQTEpVF6' className='underline bold'>
                  Facebook
                </a>
              </li>
              <li className='line-through opacity-50'>
                <strong>Nordic Webinar Tour </strong> - 19th January 8pm CET -
                🇩🇰 Danish webinar with Frederik Bentler (Formand - Dansk Padel
                Forbund)-{' '}
                <a
                  className='underline bold'
                  href='https://www.linkedin.com/video/event/urn:li:ugcPost:7019616760236523521/'
                >
                  Linkedin
                </a>{' '}
                |{' '}
                <a className='underline bold' href='https://fb.me/e/4daLMgEsv'>
                  Facebook
                </a>
              </li>
              <li className='line-through opacity-50'>
                <strong>Nordic Webinar Tour </strong> - 25th January 8pm CET -
                🇳🇴 Norwegian webinar with Håkan Tollefsen (Acenta - House of
                Padel)-{' '}
                <a
                  className='underline bold'
                  href='https://www.linkedin.com/video/event/urn:li:ugcPost:7019690293608263680/'
                >
                  Linkedin
                </a>{' '}
                |{' '}
                <a className='underline bold' href='https://fb.me/e/2kqVAfjj5'>
                  Facebook
                </a>
              </li>
            </ul>
            <p className='mt-6 '>
              If you are interested in joining us for a presentation please let
              us know by filling the form below.
            </p>
          </div>
          <Form
            className='w-full   my-6 text-slate-900  dark:text-white md:my-auto space-y-vw-4-min@xl bg-white dark:bg-slate-900   bg-opacity-50 backdrop-blur-lg shadow-2xl	 p-12    h-fit '
            method='post'
            aria-hidden={state === 'success'}
          >
            <fieldset>
              <p className='font-heading text-lg  uppercase mb-4'>
                Interested in learning more about Padel Africa?
              </p>
              <div className='mb-6'>
                <label htmlFor='name' className='block  text-xs   '>
                  Your Name
                </label>
                <input
                  type='text'
                  name='name'
                  id='name'
                  className='bg-gray-50 border border-gray-300 dark:text-slate-900 text-sm focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 0  dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:placeholder-gray-400'
                  placeholder='Joe Bloggs'
                  required
                />
              </div>
              <div className='mb-6'>
                <label htmlFor='email' className='block text-xs  '>
                  Your Email
                </label>
                <input
                  type='email'
                  name='email'
                  id='email'
                  className='bg-gray-50 border border-gray-300 text-sm dark:text-slate-900  focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:placeholder-gray-400  dark:focus:border-blue-500'
                  placeholder='name@mail.com'
                  required
                />
              </div>

              <div className='mb-6'>
                <label htmlFor='phone' className='block text-xs  '>
                  Your Phone
                </label>
                <input
                  type='text'
                  name='phone'
                  id='phone'
                  className='bg-gray-50 border border-gray-300 text-sm dark:text-slate-900  focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:placeholder-gray-400  dark:focus:border-blue-500'
                  placeholder='01 23 456 789'
                  required
                />
              </div>

              <div className='mb-6 hidden'>
                <label htmlFor='company' className='block text-xs '>
                  Which webinar
                </label>
                <select
                  id='event'
                  name='event'
                  className='bg-gray-50 border border-gray-300 text-sm dark:text-slate-900   block w-full p-2.5    dark:focus:ring-blue-500 dark:focus:border-blue-500'
                >
                  <option value='swedish'>Swedish - 18th Jan - 8pm CET</option>
                  <option value='danish'>Danish - 19th Jan - 8pm CET</option>
                  <option value='norwegian'>
                    Norwegian - 25th Jan - 8pm CET
                  </option>

                  <option value='all'>All of them</option>
                </select>
              </div>

              <button
                type='submit'
                className=' py-4 px-6 bg-gradient-to-br from-green-300 to-slate-900 dark:to-yellow-300 text-white dark:text-slate-900 font-heading uppercase hover:bg-gradient-to-tl hover:scale-105 shadow-2xl '
              >
                Submit
              </button>
            </fieldset>
            <p>{actionData?.error ? actionData.message : <> &nbsp; </>}</p>
          </Form>
          <div
            className='w-full  my-10 text-slate-900  dark:text-white md:my-auto space-y-vw-4-min@xl bg-white dark:bg-slate-900 dark:bg-opacity-75  bg-opacity-50 backdrop-blur-lg shadow-2xl	 p-6    h-fit '
            //className={ if (state === "sucess")  {'hidden'} else{'block'} }
            aria-hidden={state !== 'success'}
          >
            <h2 className='text-2xl font-heading'>
              🚀 Thank you for reaching out
            </h2>

            <p>
              Thanks for expressing interest, you will be sent an email with
              more information.
            </p>
            <Link className='underline text-green-300' to='.'>
              Start Over
            </Link>
          </div>
        </aside>
      </section>
      <CTA
        heading='Are you interested in partnering with the Number 1 African Padel company?'
        body='At this very early stage in our development we are interested in finding partners from all sectors to investigate partnership possibilities. If this sounds like you - get in touch.'
        buttonText='Contact Us'
        buttonTo='#contact'
      />
    </>
  );
}
