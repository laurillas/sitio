import {getPayload, Where} from "payload";
import config from "@payload-config";

export async function getNews() {
   const payload = await getPayload({config})

   const news = await payload.find({
      collection: 'news',
      sort: '-publishedAt',
      limit: 10
   });

   return news.docs;
}

export async function getNewsArticle(slug: string) {
   const payload = await getPayload({config});

   const query: Where = {
      slug: {
         equals: slug,
      }
   }

   const news = await payload.find({
      collection: 'news',
      limit: 1,
      where: query
   });

   return news.docs.at(0);
}

export async function getDocuments() {
   const payload = await getPayload({config})

   const documents = await payload.find({
      collection: 'documents',
      sort: '-publishedAt',
      limit: 10
   });

   return documents.docs;
}