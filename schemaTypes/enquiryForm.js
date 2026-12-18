export const enquiryFormConfigSchema = {
  name: 'enquiryFormConfig',
  title: 'Enquiry Form Config',
  type: 'document',
  fields: [
    {name: 'heading', title: 'Heading', type: 'string'},
    {name: 'subheading', title: 'Subheading', type: 'text'},
    {name: 'submitButtonLabel', title: 'Submit Button Label', type: 'string'},
    {name: 'privacyPolicyText', title: 'Privacy Consent Text', type: 'text'},
  ],
};