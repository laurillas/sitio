import { ArrowRight } from "lucide-react"
import Image from "next/image"

const stories = [
  { id: 1, name: "bbcnews", image: "/photo.jpg", color: "bg-red-600" },
  { id: 2, name: "ecommurz", image: "/photo.jpg", color: "bg-red-500" },
  { id: 3, name: "formula_one", image: "/photo.jpg", color: "bg-red-600" },
  { id: 4, name: "_alvian.de...", image: "/photo.jpg", color: "bg-pink-400" },
  { id: 5, name: "goal", image: "/photo.jpg", color: "bg-gray-900" },
  { id: 6, name: "apple", image: "/photo.jpg", color: "bg-gray-100" },
  { id: 7, name: "samsung", image: "/photo.jpg", color: "bg-blue-600" },
  { id: 8, name: "idntimes", image: "/photo.jpg", color: "bg-red-500" },
  { id: 9, name: "kretyastudio", image: "/photo.jpg", color: "bg-gray-900" },
  { id: 10, name: "fitra.eri", image: "/photo.jpg", color: "bg-gray-900" },
  { id: 11, name: "fitra.eri", image: "/photo.jpg", color: "bg-gray-900" },
  { id: 12, name: "fitra.eri", image: "/photo.jpg", color: "bg-gray-900" },
]

export function BuletinStory() {
  return (
    <section className="pt-6 border-t border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">Sistemas</h2>
        {/*<button className="flex items-center gap-1 text-red-500 text-sm font-medium hover:text-red-600">*/}
        {/*  See all*/}
        {/*  <ArrowRight className="w-4 h-4" />*/}
        {/*</button>*/}
      </div>
      <div className="flex items-center justify-between overflow-x-auto pb-2">
        {stories.map((story) => (
          <div key={story.id} className="flex flex-col items-center gap-2 shrink-0 cursor-pointer group">
            <div className="w-16 h-16 rounded-full p-0.5 bg-gradient-to-tr from-red-500 to-pink-500">
              <div className="w-full h-full rounded-full bg-white p-0.5">
                <Image
                  src={story.image}
                  alt={story.name}
                  width={60}
                  height={60}
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
            </div>
            <span className="text-xs text-gray-600 group-hover:text-gray-900 truncate max-w-[64px]">
              {story.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
