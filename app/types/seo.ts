import type { FAQPage, TechArticle, WithContext } from 'schema-dts';

export type ArticleStructuredData = WithContext<TechArticle>;

export type FAQStructuredData = WithContext<FAQPage>;
