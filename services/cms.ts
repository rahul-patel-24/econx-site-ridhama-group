import { StaticCmsProvider, WordPressRestProvider, type CmsProvider } from "@/lib/wordpress";

export const cms: CmsProvider = process.env.WORDPRESS_REST_URL
  ? new WordPressRestProvider(process.env.WORDPRESS_REST_URL)
  : new StaticCmsProvider();
