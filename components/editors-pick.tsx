import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const articlesData = [
  {
    id: "10",
    slug: "chatgpt-generative-ai-hiring",
    image: "/photo.jpg",
    source: "BBC News",
    time: "11 hours ago",
    title: "ChatGPT: How generative AI could change hiring as we...",
    category: "Work",
    categoryColor: "text-gray-600",
    readTime: "16 min read"
  },
  {
    id: "11",
    slug: "disney-verified-twitter",
    image: "/photo.jpg",
    source: "CNN",
    time: "12 hours ago",
    title: "Twitter gives fake Disney account verified status...",
    category: "Technology",
    categoryColor: "text-green-600",
    readTime: "9 min read"
  },
  // {
  //   id: "12",
  //   slug: "shakespeare-first-edition-display",
  //   image: "/photo.jpg",
  //   source: "CNN",
  //   time: "13 hours ago",
  //   title: "First edition Shakespeare text from 1623 goes on display...",
  //   category: "Culture",
  //   categoryColor: "text-red-500",
  //   readTime: "6 min read"
  // }
]

export function EditorsPick() {
  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">Editor&apos;s Pick</h2>
        <button className="flex items-center gap-1 text-red-500 text-sm font-medium hover:text-red-600">
          See all
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
      
      {/* Featured Article */}
      <Link href="/article/iphone-15-rumors-2023" className="relative rounded-xl overflow-hidden h-[200px] mb-5 group cursor-pointer block">
        <Image
          src="/photo.jpg"
          alt="iPhone 15"
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        <div className="absolute top-3 left-3">
          <span className="text-xs text-white/80 bg-black/30 px-2 py-1 rounded">6 hours ago</span>
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-white font-bold text-lg leading-tight mb-1">
            Rumors about the iPhone 15, expected in 2023
          </h3>
          <p className="text-white/70 text-xs line-clamp-2">
            2022 released the iPhone 14 and iPhone 14 and 14 Pro models, but we&apos;ve been hearing rumors about the iPhone 15 since well before the iPhone 14 was available for purchase.
          </p>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-xs text-white/80">8 min read</span>
          </div>
        </div>
      </Link>
      <Link href="/article/iphone-15-rumors-2023" className="relative rounded-xl overflow-hidden h-[200px] mb-5 group cursor-pointer block">
        <Image
          src="/photo.jpg"
          alt="iPhone 15"
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        <div className="absolute top-3 left-3">
          <span className="text-xs text-white/80 bg-black/30 px-2 py-1 rounded">6 hours ago</span>
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-white font-bold text-lg leading-tight mb-1">
            Rumors about the iPhone 15, expected in 2023
          </h3>
          <p className="text-white/70 text-xs line-clamp-2">
            2022 released the iPhone 14 and iPhone 14 and 14 Pro models, but we&apos;ve been hearing rumors about the iPhone 15 since well before the iPhone 14 was available for purchase.
          </p>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-xs text-white/80">8 min read</span>
          </div>
        </div>
      </Link>
      <Link href="/article/iphone-15-rumors-2023" className="relative rounded-xl overflow-hidden h-[200px] mb-2 group cursor-pointer block">
        <Image
          src="/photo.jpg"
          alt="iPhone 15"
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        <div className="absolute top-3 left-3">
          <span className="text-xs text-white/80 bg-black/30 px-2 py-1 rounded">6 hours ago</span>
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-white font-bold text-lg leading-tight mb-1">
            Rumors about the iPhone 15, expected in 2023
          </h3>
          <p className="text-white/70 text-xs line-clamp-2">
            2022 released the iPhone 14 and iPhone 14 and 14 Pro models, but we&apos;ve been hearing rumors about the iPhone 15 since well before the iPhone 14 was available for purchase.
          </p>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-xs text-white/80">8 min read</span>
          </div>
        </div>
      </Link>
      
      {/* Article Grid */}
      {/*<div className="grid grid-cols-2 gap-3">*/}
      {/*  {articlesData.map((article) => (*/}
      {/*    <Link key={article.id} href={`/article/${article.slug}`} className="group cursor-pointer">*/}
      {/*      <div className="h-[80px] rounded-lg overflow-hidden mb-2">*/}
      {/*        <Image*/}
      {/*          src={article.image}*/}
      {/*          alt={article.title}*/}
      {/*          width={120}*/}
      {/*          height={80}*/}
      {/*          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"*/}
      {/*        />*/}
      {/*      </div>*/}
      {/*      <div className="flex items-center gap-1 mb-1">*/}
      {/*        <div className="w-3 h-3 rounded-full bg-red-600"></div>*/}
      {/*        <span className="text-[10px] text-gray-600">{article.source}</span>*/}
      {/*        <span className="text-gray-400 text-[10px]">|</span>*/}
      {/*        <span className="text-[10px] text-gray-500">{article.time}</span>*/}
      {/*      </div>*/}
      {/*      <h4 className="text-[11px] font-semibold text-gray-900 leading-tight line-clamp-2 group-hover:text-gray-700">*/}
      {/*        {article.title}*/}
      {/*      </h4>*/}
      {/*      <div className="flex items-center gap-1 mt-1">*/}
      {/*        <span className={`text-[10px] font-medium ${article.categoryColor}`}>{article.category}</span>*/}
      {/*        <span className="text-gray-400 text-[10px]">|</span>*/}
      {/*        <span className="text-[10px] text-gray-500">{article.readTime}</span>*/}
      {/*      </div>*/}
      {/*    </Link>*/}
      {/*  ))}*/}
      {/*</div>*/}
    </section>
  )
}
