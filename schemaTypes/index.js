import { courseSchema } from "./courses";
import { enquiryFormConfigSchema } from "./enquiryForm";
import { roadmapMilestoneSchema } from "./roadMap";
import { siteSettingsSchema } from "./siteSettings";

export const schemaTypes = [
  siteSettingsSchema,
  courseSchema,
  roadmapMilestoneSchema,
  enquiryFormConfigSchema,
];
