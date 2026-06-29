import {CollectionConfig} from "payload";
import {anyone} from "@/access/anyone";

export const Document: CollectionConfig = {
   slug: 'documents',
   access: {
      read: anyone
   },
   labels: {
      singular: 'Documento',
      plural: 'Documentos'
   },
   admin: {
      defaultColumns: ['title', 'downloadLink', 'publishedAt'],
      useAsTitle: 'title'
   },
   fields: [
      {
         name: 'title',
         type: 'text',
         label: 'Título',
         required: true,
      },
      {
         name: 'image',
         type: 'upload',
         relationTo: 'media',
         required: true,
      },
      {
         name: 'downloadLink',
         type: 'text',
         label: 'Enlace de descarga',
         required: true,
      },
      {
         name: 'publishedAt',
         type: 'date',
         label: 'Fecha de publicación',
         required: true,
         admin: {
            date: {
               pickerAppearance: 'dayOnly',
            },
            position: 'sidebar',
         }
      }
   ]
}