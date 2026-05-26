import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const sideArticles = [
  {
    id: "7",
    slug: "qatar-city-of-future",
    image: "/photo.jpg",
    source: "BBC News",
    time: "20 hours ago",
    title: "Inside Qatar's 'city of the future'...",
    category: "Travel",
    categoryColor: "text-red-500",
    readTime: "4 min read"
  },
  {
    id: "8",
    slug: "wrexham-promotion",
    image: "/photo.jpg",
    source: "Goal",
    time: "22 hours ago",
    title: "Wrexham secures promotion in front of...",
    category: "Sport",
    categoryColor: "text-red-500",
    readTime: "6 min read"
  }
]

export function MustRead() {
  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900">Must Read</h2>
        <button className="flex items-center gap-1 text-red-500 text-sm font-medium hover:text-red-600">
          See all
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
      
      {/* Featured Must Read */}
      <div className="flex gap-4 mb-4">
        <Link href="/article/taylor-swift-eras-tour-message" className="flex-1 relative rounded-xl overflow-hidden h-[200px] group cursor-pointer">
          <Image
            src="/photo.jpg"
            alt="Taylor Swift"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-4 h-4 rounded-full bg-red-600"></div>
              <span className="text-xs text-white/80">CNN</span>
              <span className="text-white/60 text-xs">|</span>
              <span className="text-xs text-white/80">5 hours ago</span>
            </div>
            <h3 className="text-white font-semibold text-sm leading-tight">
              Taylor Swift is sending a powerful message to women on the Eras...
            </h3>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-red-400 text-xs font-medium">Entertainment</span>
              <span className="text-white/60 text-xs">|</span>
              <span className="text-xs text-white/80">10 min read</span>
            </div>
          </div>
        </Link>
        
        {/* Side articles */}
        <div className="w-[140px] flex flex-col gap-4">
          {sideArticles.map((article) => (
            <Link key={article.id} href={`/article/${article.slug}`} className="group cursor-pointer">
              <div className="h-[70px] rounded-lg overflow-hidden mb-2">
                <Image
                  src={article.image}
                  alt={article.title}
                  width={140}
                  height={70}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="flex items-center gap-1 mb-1">
                <div className="w-3 h-3 rounded-full bg-red-600"></div>
                <span className="text-[10px] text-gray-600">{article.source}</span>
                <span className="text-gray-400 text-[10px]">|</span>
                <span className="text-[10px] text-gray-500">{article.time}</span>
              </div>
              <h4 className="text-xs font-semibold text-gray-900 leading-tight line-clamp-2 group-hover:text-gray-700">
                {article.title}
              </h4>
              <div className="flex items-center gap-1 mt-1">
                <span className={`text-[10px] font-medium ${article.categoryColor}`}>{article.category}</span>
                <span className="text-gray-400 text-[10px]">|</span>
                <span className="text-[10px] text-gray-500">{article.readTime}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
