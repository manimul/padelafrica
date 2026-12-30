import { getClient } from '~/lib/sanity/getClient';

const SITE = 'https://www.padelafrica.africa';
const PAGES = [
  '',
  '/about',
  '/company',
  '/join-us',
  '/invest',
  '/news',
  '/partners',
  '/contact',
  '/policy',
];

export const loader = async () => {
  const entries: { _type: string; slug: string }[] = await getClient().fetch(
    `*[_type in ["news", "partners"] && defined(slug.current)] | order(_type asc, publishedDate desc) { _type, "slug": slug.current }`
  );
  const paths = [
    ...PAGES,
    ...entries.map((e) => `/${e._type}/${encodeURIComponent(e.slug)}`),
  ];
  const urls = paths.map((p) => `  <url><loc>${SITE}${p || '/'}</loc></url>`);

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join(
      '\n'
    )}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
  );
};
