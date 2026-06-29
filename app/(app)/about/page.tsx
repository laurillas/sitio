import Image from "next/image";
import {getDocuments} from "@/app/(app)/actions";
import {Media} from "@/payload-types";
import Link from "next/link";

export default async function AboutPage() {
   const documents = await getDocuments();
   const structures = [
      {
         id: "1",
         name: "Miguel Díaz-Canel Bermúdez",
         structure: "Primer Secretario del Comité Central del Partido",
         charge: "Primer Secretario del Comité Central del Partido",
         image: "/miguel-diaz-canel-bermudez.jpg"
      },
      {
         id: "2",
         name: "Roberto Tomás Morales Ojeda",
         structure: "Secretario de Organización del Comité Central del Partido",
         charge: "Secretario de Organización del Comité Central del Partido",
         image: "/roberto-morales-ojeda.jpg"
      },
      {
         id: "3",
         name: "Juan Esteban Lazo Hernández",
         structure: "Presidente del Consejo de Estado de la República de Cuba",
         charge: "Presidente del Consejo de Estado de la República de Cuba",
         image: "/juan-esteban-lazo-hernandez.jpg"
      },
      {
         id: "4",
         name: "Salvador Valdés Mesa",
         structure: "Vicepresidente de la República de Cuba",
         charge: "Vicepresidente de la República de Cuba",
         image: "/salvador-valdes-mesa.jpg"
      },
      {
         id: "5",
         name: "Manuel Marrero Cruz",
         structure: "Primer Ministro de la República de Cuba",
         charge: "Primer Ministro de la República de Cuba",
         image: "/manuel-marrero-cruz.png"
      }
   ]

   return (
      <>
         <div className="relative mb-16 h-screen">
            <Image
               src="/about.jpg"
               alt="John Wick Chapter 4"
               fill
               className="object-cover absolute"
            />
         </div>
         <div className="max-w-6xl mx-auto px-4 ">
            <div className="w-full">
               <div className="mb-14 space-y-4">
                  <p className="text-[#1F4496] font-bold text-2xl">Misión</p>
                  <hr/>
                  <p className="text-lg">El desarrollo de la economía nacional, junto a la lucha por la paz y la firmeza
                     ideológica constituyen
                     las principales misiones del Partido.</p>
               </div>

               <div className="mb-14 space-y-4">
                  <p className="text-[#1F4496] font-bold text-2xl ">Nuestra historia</p>
                  <hr/>
                  <p className="text-justify  text-lg">Tras un proceso complejo de unidad estratégica, no exento de
                     dificultades y
                     contradicciones, iniciado a partir del golpe de Estado de marzo de 1952, las tres principales
                     fuerzas
                     revolucionarias que lucharon contra la dictadura de Batista, el Movimiento Revolucionario 26 de
                     Julio,
                     el Directorio Revolucionario y el Partido Socialista Popular, deciden primero, tras el triunfo de
                     enero de 1959 y reconociendo el liderazgo indiscutible de Fidel, coordinar sus esfuerzos y,
                     posteriormente, a partir del 26 de julio de 1961 integrarse en lo que se les denominó
                     Organizaciones
                     Revolucionarias Integradas. Existieron hasta el 26 de marzo de 1962 en que por las manifestaciones
                     y
                     prácticas sectarias dañinas a la unidad, por decisión de su Dirección Nacional, se desintegran y
                     comienza la construcción del Partido Unido de la Revolución Socialista de Cuba en todo el país, a
                     partir de los principios ideológicos y organizativos señalados por Fidel. El 3 de octubre de 1965,
                     en
                     importante reunión de militantes y dirigentes políticos y partidistas, se aprueba el nombre de
                     Partido
                     Comunista de Cuba y se crean el Comité Central, el Buró Político, el Secretariado y las comisiones
                     de
                     trabajo. Fidel es elegido Primer Secretario.</p>
               </div>

               <div className="mb-14 space-y-4">
                  <p className="text-[#1F4496] font-bold text-2xl">Documentos Rectores</p>
                  <hr/>
                  <div className="flex gap-2 flex-wrap justify-around">
                     {documents.map((document) => (
                        <Link href={document.downloadLink} target="_blank" key={document.id} download>
                           <div className=" rounded-xl border shadow-2xl">
                              <div className="mb-2">
                                 <Image src={(document.image as Media).url!} alt={(document.image as Media).alt}
                                        width={200}
                                        height={200}
                                        className="rounded-xl"
                                 />
                              </div>
                              <div className="px-4 w-50 text-gray-400">
                                 <h4>{document.title}</h4>
                              </div>
                           </div>
                        </Link>
                     ))}
                  </div>
               </div>
               <div className="mb-14">
                  <p className="text-[#1F4496] font-bold text-2xl mb-4">Organismos</p>
                  <hr className="mb-8"/>
                  <div className="flex justify-between mb-16">
                     {structures.map((structure) => (
                        <div key={structure.id} className="mb-4">
                           <div className="mb-4 relative w-50 h-50 rounded-lg">
                              <Image className="fit-content rounded-lg shadow-lg" src={structure.image}
                                     alt={structure.name} fill/>
                           </div>
                           <div className="">
                              <p className="text-red-600 text-center mb-4">{structure.name}</p>
                              <p className="text-gray-400 text-center mx-auto max-w-40">{structure.charge}</p>
                           </div>
                        </div>
                     ))}
                  </div>

               </div>
            </div>
         </div>
      </>
   )
}