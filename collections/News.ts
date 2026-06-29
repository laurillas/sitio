import type {CollectionConfig} from 'payload'
import {anyone} from "@/access/anyone";
import {slugify} from "payload/shared";

export const News: CollectionConfig = {
   slug: 'news',
   labels: {
      singular: 'Noticia',
      plural: 'Noticias',
   },
   admin: {
      defaultColumns: ['title', 'authorName', 'publishedAt'],
      useAsTitle: 'title',
   },
   access: {
      read: anyone,
   },
   fields: [
      {
         name: 'image',
         type: 'upload',
         relationTo: 'media',
         required: true,
      },
      {
         name: 'title',
         type: 'text',
         label: 'Título',
         required: true,
      },
      {
         name: 'category',
         type: 'relationship',
         label: 'Categoría',
         relationTo: 'category',
         required: true,
      },
      {
         name: 'source',
         type: 'text',
         label: 'Fuente',
         required: true,
      },
      {
         name: 'slug',
         type: 'text',
         unique: true,
         index: true,
         required: true,
         admin: {
            readOnly: true,
         },
         hooks: {
            beforeValidate: [
               ({value, data}) => {
                  if (value) return value;
                  return slugify(data?.title ?? '');
               }
            ]
         }
      },
      {
         name: 'description',
         type: 'textarea',
         label: 'Descripción',
         required: true,
      },
      {
         name: 'content',
         type: 'richText',
         label: 'Contenido',
         required: true,
      },
      {
         name: 'authorName',
         type: 'text',
         label: 'Autor',
         required: true,
      },
      {
         name: 'publishedAt',
         type: 'date',
         label: 'Fecha de publicación',
         required: true,
         admin: {
            date: {
               pickerAppearance: 'dayAndTime',
            },
            position: 'sidebar',
         },
         hooks: {
            beforeChange: [
               ({operation, value}) => {
                  if (operation === 'create' && !value) {
                     return new Date()
                  }
                  return value
               },
            ],
         },
      },
   ],
}
