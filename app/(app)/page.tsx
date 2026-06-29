import {WelcomeBanner} from "@/components/welcome-banner";
import {BuletinStory} from "@/components/buletin-story";
import {LatestNews} from "@/components/latest-news";
import {getNews} from "@/app/(app)/actions";

export default async function Home() {
   const news = await getNews();
   return (
      <div className="space-y-16">
         <main className=" mx-auto px-4 py-6 mb-16">
            <div className="flex gap-8 mx-auto">
               {/* Left Column */}
               <div className="flex-1 max-w-6xl px-4 mx-auto">
                  <WelcomeBanner/>
                  {/*<FeaturedArticle />*/}
                  <LatestNews news={news} />
                  <BuletinStory/>
               </div>
            </div>
         </main>
      </div>
   );
}
