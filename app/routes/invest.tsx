import { ActionFunction, Form, useActionData, Link, Meta } from 'remix';

import CTA from '~/Components/cta';
import Hero from '~/Components/campaign-hero';
import BgImg from '~/images/web-bg.jpg';
import Facts from '~/Components/facts';
import CTAMail from '~/Components/cta-mail';
import MetaImg from '~/images/meta-image.png';

export let action: ActionFunction = async ({ request }) => {
  let formData = await request.formData();
  let email = formData.get('email');
  let name = formData.get('name');

  //process.env.CONVERTKIT_KEY = 'lGf6kOnFOOC-YOikZD_YPw';

  const API_KEY = 'lGf6kOnFOOC-YOikZD_YPw';
  const FORM_ID = '3022054';
  const API = 'https://api.convertkit.com/v3/';

  let res = await fetch(`${API}/forms/${FORM_ID}/subscribe`, {
    method: 'post',
    body: JSON.stringify({
      email: email,
      first_name: name,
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
    title: 'Invest in Padel Africa - More Than Sport',
    description:
      'Contact Padel Africa and get in touch to discuss how you would like to be involved in bringing padel, as a sport, a lifestyle, and a community builder, to Africa.   ',
    keywords:
      'padel, africa, sport, contact, ghana, rwanda, kenya, uganda, community',
    'og:image': `https://www.padel.africa${MetaImg}`,
  };
};

export default function Invest() {
  let actionData = useActionData();
  let state: 'idle' | 'success' | 'error' = actionData?.subscription
    ? 'success'
    : actionData?.error
    ? 'error'
    : 'idle';
  const darkMode = false;

  return (
    <>
      <section className='my-auto min-h-screen bg-gradient-to-bl from-slate-900 to-slate-800 md:px-32 md:py-24 py-12 px-3 flex md:flex-row flex-col justify-between text-black '>
        <aside
          id='events'
          className='bg-gray-50 md:w-2/5 mx-auto h-fit   space-y-2   '
        >
          <Form
            className='w-full   my-6 text-slate-900 border-2 border-yellow-500 shadow-lg shadow-green-500   dark:text-white md:my-auto space-y-vw-4-min@xl bg-white dark:bg-slate-900   bg-opacity-50 backdrop-blur-lg 	 p-12    h-fit '
            method='post'
            aria-hidden={state === 'success'}
          >
            <fieldset>
              <p className='font-heading text-xl  mb-4'>
                Would you like to recieve our prospectus and learn more about
                becoming a shareholder in Padel Africa? Share your details and
                we will send you an information pack.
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
                  Your email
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
            className='w-full  my-10 text-white md:my-auto space-y-vw-4-min@xl  bg-slate-900   shadow-2xl	 p-6    h-fit '
            //className={ if (state === "sucess")  {'hidden'} else{'block'} }
            aria-hidden={state !== 'success'}
          >
            <h2 className='text-2xl font-heading'>
              🚀 Thank you - we'll send you the info pack shortly.
            </h2>

            <Link className='underline text-green-300' to='.'>
              Start Over
            </Link>
          </div>
        </aside>
      </section>
    </>
  );
}
