import {WelcomeBanner} from "@/components/welcome-banner";
import {FeaturedArticle} from "@/components/featured-article";
import {LatestNews} from "@/components/latest-news";
import {EditorsPick} from "@/components/editors-pick";

export default function NewsPage() {
   return (
      <>
         <div className="max-w-6xl px-4 mx-auto pb-6">
            <WelcomeBanner/>
            <FeaturedArticle/>
            <div className="grid grid-cols-4 gap-6">
               <div className="col-span-3">
                  <LatestNews/>
                  <LatestNews/>
               </div>

               <div className="shrink-0 col-span-1">
                  <EditorsPick/>
               </div>
            </div>
         </div>
      </>
   )
}