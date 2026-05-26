import {WelcomeBanner} from "@/components/welcome-banner";
import {BuletinStory} from "@/components/buletin-story";
import {LatestNews} from "@/components/latest-news";

export default function Home() {
  return (
    <div className="space-y-16">
       <main className=" mx-auto px-4 py-6">
          <div className="flex gap-8 mx-auto">
             {/* Left Column */}
             <div className="flex-1 max-w-[1080px] mx-auto">
                <WelcomeBanner />
                {/*<FeaturedArticle />*/}
                <LatestNews />
                <BuletinStory />
             </div>
          </div>
       </main>
    </div>
  );
}
