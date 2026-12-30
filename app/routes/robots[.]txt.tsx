export const loader = () =>
  new Response(
    'User-agent: *\nAllow: /\n\nSitemap: https://www.padelafrica.africa/sitemap.xml\n',
    { headers: { 'Content-Type': 'text/plain' } }
  );
