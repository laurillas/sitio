import Image from "next/image"
import Link from "next/link"
import { Clock4, Bookmark } from 'lucide-react';

export function FeaturedArticle() {
  return (
    <Link href="/article/john-wick-chapter-4-streaming" className="gap-6 mb-8 pb-8 border-b border-gray-100 group">
      <div className="max-w-6xl h-137.5 relative px-8 rounded-xl overflow-hidden shrink-0 mb-8">
        <Image
          src="/photo.jpg"
          alt="John Wick Chapter 4"
          fill
          className="object-cover"
        />
        <div className="absolute bottom-0 mb-8 w-2/3">
          <h2 className=" text-2xl font-bold text-white mb-3 leading-tight group-hover:text-gray-100 transition-colors">
            Where To Watch &apos;John Wick: Chapter 4&apos;
          </h2>
          <hr className="text-white pb-4" />
          <div className="flex items-center gap-2">
            <Clock4 className="text-white"/>
            <span className="text-white text-sm font-medium"> Movies</span>
            <Bookmark className="text-white"/>
            <span className="text-sm text-white">4 min read</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
