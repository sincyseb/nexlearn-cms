export const siteSettingsSchema = {
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    {name: 'brandName', title: 'Brand Name', type: 'string'},
    {name: 'websiteDescription', title: 'Website Description', type: 'text'},
    {
      name: 'hero',
      title: 'Hero Content',
      type: 'object',
      fields: [
        {name: 'heading', title: 'Main Heading', type: 'string'},
        {name: 'supportingText', title: 'Supporting Text', type: 'text'},
        {name: 'brandLine', title: 'Brand Line', type: 'string'},
        {name: 'primaryCtaLabel', title: 'Primary CTA Label', type: 'string'},
        {name: 'primaryCtaHref', title: 'Primary CTA Link', type: 'string'},
        {name: 'secondaryCtaLabel', title: 'Secondary CTA Label', type: 'string'},
        {name: 'secondaryCtaHref', title: 'Secondary CTA Link', type: 'string'},
        {name: 'heroImage', title: 'Hero Image', type: 'image', options: {hotspot: true}},
      ],
    },
    {
      name: 'contact',
      title: 'Contact Information',
      type: 'object',
      fields: [
        {name: 'email', title: 'Email', type: 'string'},
        {name: 'phone', title: 'Phone', type: 'string'},
        {name: 'whatsapp', title: 'WhatsApp', type: 'string'},
        {name: 'address', title: 'Address', type: 'text'},
        {
          name: 'socialLinks',
          title: 'Social Media Links',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                {name: 'platform', title: 'Platform', type: 'string'},
                {name: 'url', title: 'URL', type: 'url'},
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'footer',
      title: 'Footer Settings',
      type: 'object',
      fields: [
        {
          name: 'navigationLinks',
          title: 'Navigation Links',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                {name: 'label', title: 'Label', type: 'string'},
                {name: 'href', title: 'Path', type: 'string'},
              ],
            },
          ],
        },
        {name: 'copyrightText', title: 'Copyright Text', type: 'string'},
      ],
    },
  ],
};