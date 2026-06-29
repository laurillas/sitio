import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { articles } from "@/lib/articles-data"
import {Media, News} from "@/payload-types";

const newsItems = articles.slice(0, 4).map(article => ({
  id: article.id,
  slug: article.slug,
  image: article.image.replace('w=800', 'w=400').replace('h=500', 'h=300'),
  source: article.source,
  sourceIcon: article.sourceIcon,
  time: article.time,
  title: article.title,
  description: article.description,
  category: article.category,
  categoryColor: article.categoryColor,
  readTime: article.readTime
}))

export function LatestNews({news}:{news:News[]}) {
  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">Noticias Recientes</h2>
        <button className="flex items-center gap-1 text-red-500 text-sm font-medium hover:text-red-600">
          Ver Todas
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
      <div className="grid grid-cols-4 gap-4">
        {news.map((item) => (
          <Link key={item.id} href={`/news/${item.slug}`} className="group cursor-pointer">
            <div className="h-[120px] rounded-lg overflow-hidden mb-3">
              <Image
                src={(item.image as Media).url!}
                alt={item.title}
                width={200}
                height={120}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs">{item.authorName}</span>
              {/*<span className="text-xs font-medium text-gray-900">{item.source}</span>*/}
              {/*<span className="text-gray-400 text-xs">•</span>*/}
              {/*<span className="text-xs text-gray-500">{item.time}</span>*/}
            </div>
            <h3 className="text-sm font-semibold text-gray-900 mb-2 leading-tight line-clamp-2 group-hover:text-gray-700">
              {item.title}
            </h3>
            <p className="text-xs text-gray-500 leading-relaxed line-clamp-3 mb-2">
              {item.description}
            </p>
            <div className="flex items-center gap-2">
            {/*  <span className={`text-xs font-medium ${item.categoryColor}`}>{item.category}</span>*/}
            {/*  <span className="text-gray-400 text-xs">•</span>*/}
              <span className="text-xs text-gray-500">{item.publishedAt}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
