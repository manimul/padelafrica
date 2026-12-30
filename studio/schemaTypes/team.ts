
export default {
  name: 'team',
  title: 'Team',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule: any) => rule.required(),
    },
    {
      name: 'role',
      title: 'Role',
      type: 'string',
    },

    {
      name: 'boardPosition',
      title: 'Board Position',
      type: 'string',
    },

    {
      name: 'myTags',
      title: 'Tags',
      type: 'array',
      description:
        'Management and/or Board. This decides which team list the person appears in on the site.',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'label', title: 'Label', type: 'string'},
            {
              name: 'value',
              title: 'Value',
              type: 'string',
              description: 'Must be exactly "management" or "board"',
              options: {list: ['management', 'board']},
            },
          ],
          preview: {select: {title: 'label', subtitle: 'value'}},
        },
      ],
    },
    {
      name: 'overview',
      title: 'Overview',
      type: 'blockContent',
    },
    {
      title: 'Linkedin Link',
      name: 'linkedinUrl',
      type: 'url',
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
