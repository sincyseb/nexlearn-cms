export const roadmapMilestoneSchema = {
  name: 'roadmapMilestone',
  title: 'Roadmap Milestone',
  type: 'document',
  fields: [
    {name: 'order', title: 'Display Order', type: 'number'},
    {name: 'title', title: 'Title', type: 'string'},
    {name: 'description', title: 'Description', type: 'text'},
    {name: 'icon', title: 'Lucide Icon Name', type: 'string'},
  ],
};