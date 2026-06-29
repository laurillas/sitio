import {getNewsArticle} from "@/app/(app)/actions";
import Image from "next/image";
import {Bookmark, Clock4, FileText, User} from "lucide-react";
import {Category, Media} from "@/payload-types";
import {RichText} from "@payloadcms/richtext-lexical/react";
import dayjs from "dayjs";

export default async function NewsArticlePage({params}: { params: Promise<{ slug: string }> }) {
   const {slug} = await params;
   const news = (await getNewsArticle(slug))!;

   return (
      <div className="w-full px-8 mx-auto mb-16 pt-8">
         <div className="max-w-6xl h-137.5 mx-auto px-4 shrink-0 mb-4">
            <div className="relative h-full w-full px-8">
               <div className="absolute top-0 left-0 right-0 bottom-0 rounded-xl mask-linear-from-0 bg-black z-10"></div>
               <Image
                  src={(news.image as Media).url!}
                  alt={news.title}
                  fill
                  className="object-cover rounded-xl"
               />
               <div className="absolute bottom-0 mb-8 w-2/3 z-20">
                  <h2
                     className=" text-2xl font-bold text-white mb-3 leading-tight group-hover:text-gray-100 transition-colors">
                     {news.title}
                  </h2>
                  <hr className="text-white pb-4"/>
                  <div className="flex items-center gap-2">
                     <Clock4 className="text-white"/>
                     <span
                        className="text-white text-sm font-medium">{dayjs(news.publishedAt).format('DD/MM/YYYY')}</span>
                     <Bookmark className="text-white"/>
                     <span className="text-sm text-white">{(news.category as Category).type}</span>
                  </div>
               </div>
            </div>
         </div>

         <div className="max-w-6xl px-4 mx-auto mb-8 flex gap-4">
            <div className="flex items-center gap-2">
               <User/>
               <p>{news.authorName}</p>
            </div>
            <div className="flex items-center gap-2">
               <FileText/>
               <p>{news.source}</p>
            </div>
         </div>

         <div className="max-w-6xl mx-auto px-4 mb-8">
            <p className="font-semibold text-2xl">{news.description}</p>
         </div>

         <RichText data={news.content} className="max-w-6xl px-4  mx-auto"/>
      </div>
   )
}
