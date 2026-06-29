import {WelcomeBanner} from "@/components/welcome-banner";
import {FeaturedArticle} from "@/components/featured-article";
import {LatestNews} from "@/components/latest-news";
import {EditorsPick} from "@/components/editors-pick";
import {getNews} from "@/app/(app)/actions";

export default async function NewsPage() {
   const news = await getNews();

   return (
      <>
         <div className="max-w-6xl px-4 mx-auto pb-6">
            <WelcomeBanner/>
            <FeaturedArticle/>
            <div className="grid grid-cols-4 gap-6">
               <div className="col-span-3">
                  <LatestNews news={news} />
                  <LatestNews news={news} />
               </div>

               <div className="shrink-0 col-span-1">
                  <EditorsPick/>
               </div>
            </div>
         </div>
      </>
   )
}