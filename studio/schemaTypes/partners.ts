
export default {
  name: 'partners',
  title: 'Partners',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule: any) => rule.required(),
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description: 'The web address. Press Generate, and do not change it after publishing.',
      validation: (rule: any) => rule.required(),
      options: {
        source: 'title',
        maxLength: 100,
      },
    },

    {
      name: 'subtitle',
      title: 'Subtitle',
      type: 'string',
    },
    {
      name: 'extract',
      title: 'Extract',
      type: 'string',
    },
    {
      name: 'est',
      title: 'Est',
      type: 'string',
    },
    {
      name: 'ceo',
      title: 'CEO',
      type: 'string',
    },

    {
      name: 'ceoLinkedin',
      title: 'CEO Linkedin',
      type: 'url',
    },

    {
      name: 'market',
      title: 'Market',
      type: 'string',
    },
    {
      name: 'overview',
      title: 'Overview',
      type: 'blockContent',
    },
    {
      title: 'Website Link',
      name: 'websiteUrl',
      type: 'url',
    },
    {
      name: 'logo',
      title: 'Logo',
      type: 'image',
    },
    {
      name: 'feature',
      title: 'Featured Image',
      type: 'image',
      validation: (rule: any) => rule.required().assetRequired(),
      options: {
        hotspot: true,
      },
    },
  ],
  preview: {
    select: {
      title: 'title',
      media: 'feature',
    },
    prepare(selection: Record<string, any>) {
      return {
        title: selection.title,
        media: selection.media,
      };
    },
  },
};
