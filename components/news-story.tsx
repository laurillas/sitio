"use client"

import * as React from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"

import {
   Carousel,
   CarouselContent,
   CarouselItem,
   type CarouselApi,
} from "@/components/ui/carousel"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const images = [
   {
      src: "/photo.jpg",
      alt: "Person holding a vintage camera",
   },
   {
      src: "/photo.jpg",
      alt: "Camera on wooden surface",
   },
   {
      src: "/photo.jpg",
      alt: "Vintage film camera",
   },
   {
      src: "/photo.jpg",
      alt: "Camera with lens",
   },
   {
      src: "/photo.jpg",
      alt: "Photography equipment",
   },
]

export default function NewsStory () {
   const [api, setApi] = React.useState<CarouselApi>()
   const [current, setCurrent] = React.useState(0)
   const [count, setCount] = React.useState(0)

   React.useEffect(() => {
      if (!api) return

      setCount(api.scrollSnapList().length)
      setCurrent(api.selectedScrollSnap())

      api.on("select", () => {
         setCurrent(api.selectedScrollSnap())
      })
   }, [api])

   const scrollPrev = React.useCallback(() => {
      api?.scrollPrev()
   }, [api])

   const scrollNext = React.useCallback(() => {
      api?.scrollNext()
   }, [api])

   const scrollTo = React.useCallback(
      (index: number) => {
         api?.scrollTo(index)
      },
      [api]
   )

   return (
      <div className="w-full max-w-4xl mx-auto">
         <Carousel setApi={setApi} className="w-full">
            <CarouselContent className="-ml-0">
               {images.map((image, index) => (
                  <CarouselItem key={index} className="pl-0">
                     <div className="relative aspect-video overflow-hidden rounded-lg">
                        <Image
                           src={image.src}
                           alt={image.alt}
                           fill
                           className="object-cover"
                           priority={index === 0}
                        />
                     </div>
                  </CarouselItem>
               ))}
            </CarouselContent>
         </Carousel>

         {/* Controls container */}
         <div className="flex items-center justify-between mt-4">
            {/* Navigation arrows */}
            <div className="flex gap-2">
               <Button
                  variant="outline"
                  size="icon"
                  className="h-12 w-12 rounded-full border-2 border-foreground/20 bg-transparent hover:bg-foreground/10"
                  onClick={scrollPrev}
                  disabled={current === 0}
               >
                  <ChevronLeft className="h-6 w-6" />
                  <span className="sr-only">Previous slide</span>
               </Button>
               <Button
                  variant="outline"
                  size="icon"
                  className="h-12 w-12 rounded-full border-2 border-foreground/20 bg-transparent hover:bg-foreground/10"
                  onClick={scrollNext}
                  disabled={current === count - 1}
               >
                  <ChevronRight className="h-6 w-6" />
                  <span className="sr-only">Next slide</span>
               </Button>
            </div>

            {/* Dot indicators */}
            <div className="flex gap-2">
               {Array.from({ length: count }).map((_, index) => (
                  <button
                     key={index}
                     onClick={() => scrollTo(index)}
                     className={cn(
                        "h-3 w-3 rounded-full border-2 border-foreground/40 transition-all duration-200",
                        current === index
                           ? "bg-foreground/80 border-foreground/80"
                           : "bg-transparent hover:border-foreground/60"
                     )}
                     aria-label={`Go to slide ${index + 1}`}
                  />
               ))}
            </div>
         </div>
      </div>
   )
}
