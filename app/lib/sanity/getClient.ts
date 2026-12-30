import PicoSanity from 'picosanity';

import { config } from './config';
import imageUrlBuilder from '@sanity/image-url';

// Standard client for fetching data
export const sanityClient = new PicoSanity(config);

export const builder = imageUrlBuilder(sanityClient);

export function urlFor(source: any) {
  return builder.image(source);
}

// Returns undefined instead of throwing when an entry has no image
export function imageUrl(source: any, width: number): string | undefined {
  if (!source || (typeof source === 'object' && !source.asset))
    return undefined;
  return urlFor(source).width(width).auto('format').url() || undefined;
}

// Authenticated client for fetching draft documents
export const previewClient = new PicoSanity({
  ...config,
  useCdn: false,
  //token: process.env.SANITY_API_TOKEN,
});

// Helper function to choose the correct client
export const getClient = (usePreview = false) =>
  usePreview ? previewClient : sanityClient;
