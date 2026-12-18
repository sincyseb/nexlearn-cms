export const courseSchema = {
  name: 'course',
  title: 'Course',
  type: 'document',
  fields: [
    {name: 'title', title: 'Course Title', type: 'string'},
    {name: 'slug', title: 'Slug', type: 'slug', options: {source: 'title'}},
    {name: 'image', title: 'Course Image', type: 'image', options: {hotspot: true}},
    {name: 'shortDescription', title: 'Short Description', type: 'text'},
    {name: 'fullDescription', title: 'Full Description', type: 'text'},
    {name: 'duration', title: 'Duration', type: 'string'},
    {name: 'trainingHours', title: 'Training Hours', type: 'string'},
    {name: 'format', title: 'Course Format', type: 'string'},
    {name: 'highlights', title: 'Highlights', type: 'array', of: [{type: 'string'}]},
    {name: 'objectives', title: 'Objectives', type: 'array', of: [{type: 'string'}]},
    {
      name: 'curriculum',
      title: 'Curriculum Modules',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'moduleNumber', title: 'Module Number', type: 'string'},
            {name: 'title', title: 'Module Title', type: 'string'},
            {name: 'topics', title: 'Topics', type: 'array', of: [{type: 'string'}]},
          ],
        },
      ],
    },
    {
      name: 'projects',
      title: 'Hands-on Projects',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'title', title: 'Project Title', type: 'string'},
            {name: 'description', title: 'Project Description', type: 'text'},
          ],
        },
      ],
    },
    {name: 'isPublished', title: 'Published', type: 'boolean', initialValue: false},
  ],
};