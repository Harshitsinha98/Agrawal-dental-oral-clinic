import { defineQuery } from "next-sanity";

// Every image is projected the same way: the asset with its blur placeholder and size.
const IMG = `{..., asset->{_id, url, metadata{lqip, dimensions}}}`;
const SEO = `seo{title, description, image${IMG}}`;
const VIDEO = `{_key, name, caption, "url": file.asset->url, poster${IMG}}`;

export const settingsQuery = defineQuery(`*[_id == "settings"][0]{..., logo${IMG}, logoLight${IMG}, pageImages{treatments${IMG}, gallery${IMG}, reviews${IMG}, contact${IMG}, book${IMG}}, ${SEO}}`);

export const homepageQuery = defineQuery(`*[_id == "homepage"][0]{
  hero{..., image${IMG}, video${VIDEO}, slides[]{..., image${IMG}}},
  sections[]{
    ...,
    photos[]${IMG},
    image${IMG},
    items[]{..., "treatmentSlug": treatment->slug.current},
    videos[defined(file.asset)]${VIDEO},
    video${VIDEO}
  },
  ${SEO}
}`);

const TREATMENT = `{..., "slug": slug.current, image${IMG}, ${SEO}}`;

export const treatmentsQuery = defineQuery(
  `*[_type == "treatment" && defined(slug.current)] | order(coalesce(order, 99) asc, title asc)${TREATMENT}`,
);

export const treatmentQuery = defineQuery(`*[_type == "treatment" && slug.current == $slug][0]${TREATMENT}`);

export const doctorsQuery = defineQuery(`*[_type == "doctor"] | order(coalesce(order, 99) asc, name asc){..., photo${IMG}}`);

export const aboutQuery = defineQuery(`*[_id == "aboutPage"][0]{..., image${IMG}, ${SEO}}`);

export const galleryQuery = defineQuery(`*[_id == "gallery"][0]{
  heading, intro,
  "photos": photos[defined(asset)]${IMG},
  "beforeAfter": beforeAfter[consent == true && defined(before.asset) && defined(after.asset)]{_key, title, before${IMG}, after${IMG}},
  ${SEO}
}`);

export const reviewsQuery = defineQuery(`*[_id == "reviews"][0]{heading, intro, items, ${SEO}}`);

const POST_CARD = `{_id, title, "slug": slug.current, excerpt, category, publishedAt, featured, "treatmentSlug": treatment->slug.current, cover${IMG}, "author": author->{name, role, photo${IMG}}}`;
const POST_BODY = `body[]{..., _type == "image" => {..., asset->{_id, url, metadata{lqip, dimensions}}}}`;

export const blogPostsQuery = defineQuery(`*[_type == "blogPost" && defined(slug.current)] | order(publishedAt desc)${POST_CARD}`);

export const blogPostQuery = defineQuery(`*[_type == "blogPost" && slug.current == $slug][0]{..., "slug": slug.current, "treatmentSlug": treatment->slug.current, cover${IMG}, "author": author->{name, role, photo${IMG}}, ${POST_BODY}, ${SEO}}`);

export const blogPageQuery = defineQuery(`*[_id == "blogPage"][0]{..., image${IMG}, ${SEO}}`);

export const magazinePageQuery = defineQuery(`*[_id == "magazinePage"][0]{..., coverImage${IMG}, ${SEO}}`);

export const diaryCasesQuery = defineQuery(
  `{"total": count(*[_type == "diaryCase"]), "cases": *[_type == "diaryCase" && consent == true] | order(coalesce(order, 99) asc, _createdAt asc){..., "treatmentSlug": treatment->slug.current, "treatmentTitle": treatment->title, beforeImage${IMG}, afterImage${IMG}}}`,
);

export const facilitiesPageQuery = defineQuery(`*[_id == "facilitiesPage"][0]{..., image${IMG}, ${SEO}}`);

export const instrumentsQuery = defineQuery(
  `*[_type == "instrument" && defined(slug.current)] | order(coalesce(order, 99) asc, title asc){..., "slug": slug.current, photo${IMG}, video${VIDEO}}`,
);

export const faqsQuery = defineQuery(`*[_id == "faqs"][0]{heading, items}`);

export const chatbotQuery = defineQuery(`*[_id == "chatbot"][0]`);
