
export default {
  name: 'news',
  title: 'News',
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
      name: 'overview',
      title: 'Overview',
      type: 'blockContent',
      description: 'The full article.',
    },
    {
      name: 'extract',
      title: 'Extract',
      type: 'blockContent',
      description: 'Short introduction shown on the News page.',
    },
    {
      name: 'meta',
      title: 'Meta',
      type: 'string',
    },
    {
      name: 'publishedDate',
      title: 'Published date',
      type: 'datetime',
      description: 'Sets the order on the News page. A future date does not delay the article.',
      validation: (rule: any) => rule.required(),
    },
    {
      name: 'externalId',
      title: 'External ID',
      type: 'number',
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
      date: 'publishedDate',
      media: 'feature',
    },
    prepare(selection: Record<string, any>) {
      const year = selection.date && selection.date.split('-')[0];

      return {
        title: `${selection.title} ${year ? `(${year})` : ''}`,
        date: selection.date,
        media: selection.media,
      };
    },
  },
};
