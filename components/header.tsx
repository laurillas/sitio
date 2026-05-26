"use client"

import {Edit3, Bell} from "lucide-react"
import Link from "next/link"

import {
   NavigationMenu,
   NavigationMenuContent,
   NavigationMenuItem,
   NavigationMenuLink,
   NavigationMenuList,
   NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"


export function Header() {
   return (
      <header className="border-b border-gray-100 bg-white sticky top-0 z-50 mb-8">
         <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center gap-8">
               <div className="flex items-center gap-2">
                  <Link href="/"
                        className="text-xl font-bold text-gray-900 hover:text-gray-700 transition-colors">Buletin</Link>
                  <div className="w-px h-6 bg-gray-300 ml-2"></div>
               </div>
               <NavigationMenu>
                  <NavigationMenuList>
                     <NavigationMenuItem>
                        <NavigationMenuTrigger className="hover:text-red-600">
                           Sistemas
                        </NavigationMenuTrigger>
                        <NavigationMenuContent>
                           <NavigationMenuLink className="hover:text-red-600">Link</NavigationMenuLink>
                           <NavigationMenuLink className="hover:text-red-600">Link</NavigationMenuLink>
                           <NavigationMenuLink className="hover:text-red-600">Link</NavigationMenuLink>
                        </NavigationMenuContent>
                     </NavigationMenuItem>
                     <NavigationMenuItem>
                        <NavigationMenuLink href="/news" className="hover:text-red-600">Noticias</NavigationMenuLink>
                     </NavigationMenuItem>
                     <NavigationMenuItem>
                        <NavigationMenuTrigger className="hover:text-red-600">
                           Conócenos
                        </NavigationMenuTrigger>
                        <NavigationMenuContent>
                           <NavigationMenuLink href="/about" className="hover:text-red-600">El PCC</NavigationMenuLink>
                           <NavigationMenuLink className="hover:text-red-600">Historia del PCC</NavigationMenuLink>
                           <NavigationMenuLink className="hover:text-red-600">Organismos Superiores de
                              Dirección</NavigationMenuLink>
                           <NavigationMenuLink className="hover:text-red-600">Directorio del PCC</NavigationMenuLink>
                        </NavigationMenuContent>
                     </NavigationMenuItem>
                  </NavigationMenuList>
               </NavigationMenu>
            </div>
            <div className="flex items-center gap-4">
               <button className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-gray-900">
                  <Edit3 className="w-4 h-4"/>
                  Write
               </button>
               <button className="p-2 text-gray-600 hover:text-gray-900">
                  <Bell className="w-5 h-5"/>
               </button>
               <div className="w-8 h-8 rounded-full bg-gray-300 overflow-hidden">
                  {/*<Image*/}
                  {/*   src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face"*/}
                  {/*   alt="User avatar"*/}
                  {/*   width={32}*/}
                  {/*   height={32}*/}
                  {/*   className="w-full h-full object-cover"*/}
                  {/*/>*/}
               </div>
            </div>
         </div>
      </header>
   )
}
