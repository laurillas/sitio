import Image from "next/image";

export default function AboutPage() {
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
               <div className="mb-14">
                  <p className="text-[#1F4496] font-bold text-xl mb-4">Misión</p>
                  <hr/>
                  <p className="mb-4">El desarrollo de la economía nacional, junto a la lucha por la paz y la firmeza ideológica constituyen
                     las principales misiones del Partido.</p>
               </div>
               <div className="mb-14">
                  <p className="text-[#1F4496] font-bold text-xl mb-4">Nuestra historia</p>
                  <hr/>
                  <p className="text-justify mb-4">Tras un proceso complejo de unidad estratégica, no exento de dificultades y
                     contradicciones, iniciado a partir del golpe de Estado de marzo de 1952, las tres principales fuerzas
                     revolucionarias que lucharon contra la dictadura de Batista, el Movimiento Revolucionario 26 de Julio,
                     el Directorio Revolucionario y el Partido Socialista Popular, deciden primero, tras el triunfo de
                     enero de 1959 y reconociendo el liderazgo indiscutible de Fidel, coordinar sus esfuerzos y,
                     posteriormente, a partir del 26 de julio de 1961 integrarse en lo que se les denominó Organizaciones
                     Revolucionarias Integradas. Existieron hasta el 26 de marzo de 1962 en que por las manifestaciones y
                     prácticas sectarias dañinas a la unidad, por decisión de su Dirección Nacional, se desintegran y
                     comienza la construcción del Partido Unido de la Revolución Socialista de Cuba en todo el país, a
                     partir de los principios ideológicos y organizativos señalados por Fidel. El 3 de octubre de 1965, en
                     importante reunión de militantes y dirigentes políticos y partidistas, se aprueba el nombre de Partido
                     Comunista de Cuba y se crean el Comité Central, el Buró Político, el Secretariado y las comisiones de
                     trabajo. Fidel es elegido Primer Secretario.</p>
               </div>
               <div className="mb-14">
                  <p className="text-[#1F4496] font-bold text-xl mb-4">Documentos Rectores</p>
                  <hr/>
               </div>
               <div className="mb-14">
                  <p className="text-[#1F4496] font-bold text-xl mb-4">Organismos</p>
                  <hr/>
               </div>


            </div>
         </div>
      </>
   )
}