import { getClient } from './getClient';

// People can carry both tags, in any order.
export const getTeam = (tag: 'management' | 'board') =>
  getClient().fetch(
    `*[_type == "team" && $tag in myTags[].value]{ _id, title, boardPosition, linkedinUrl, overview, role, "featureImage": feature.asset->url }`,
    { tag }
  );
