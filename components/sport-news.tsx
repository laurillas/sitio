import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const sportArticles = [
  {
    id: "13",
    slug: "employee-engagement-managers",
    image: "/photo.jpg",
    source: "BBC",
    time: "17 hours ago",
    title: "Low employee engagement? Managers can help turn it aroun...",
    category: "Business",
    categoryColor: "text-gray-600",
    readTime: "12 min read"
  },
  {
    id: "14",
    slug: "chelsea-american-billionaire",
    image: "/photo.jpg",
    source: "Goal",
    time: "3 hours ago",
    title: "'We need to stop': Chelsea star's plea to American billionaire...",
    category: "Sport",
    categoryColor: "text-green-600",
    readTime: "10 min read"
  },
  // {
  //   id: "15",
  //   slug: "raducanu-coach-tursunov",
  //   image: "/photo.jpg",
  //   source: "BBC",
  //   time: "12 hours ago",
  //   title: "Emma Raducanu's former coach Dmitry Tursunov says he left...",
  //   category: "Sport",
  //   categoryColor: "text-red-500",
  //   readTime: "8 min read"
  // }
]

export function SportNews() {
  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900">Sport News</h2>
        <button className="flex items-center gap-1 text-red-500 text-sm font-medium hover:text-red-600">
          See all
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        {sportArticles.map((article) => (
          <Link key={article.id} href={`/article/${article.slug}`} className="group cursor-pointer">
            <div className="h-[80px] rounded-lg overflow-hidden mb-2">
              <Image
                src={article.image}
                alt={article.title}
                width={120}
                height={80}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="flex items-center gap-1 mb-1">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-[10px] text-gray-600">{article.source}</span>
              <span className="text-gray-400 text-[10px]">|</span>
              <span className="text-[10px] text-gray-500">{article.time}</span>
            </div>
            <h4 className="text-[11px] font-semibold text-gray-900 leading-tight line-clamp-2 group-hover:text-gray-700">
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
    </section>
  )
}
