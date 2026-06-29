import type {CollectionConfig} from 'payload'
import {slugify} from "payload/shared";
import {anyone} from "@/access/anyone";

export const Category: CollectionConfig = {
   slug: 'category',
   access: {
      read: anyone,
   },
   labels: {
      singular: 'Categoría',
      plural: 'Categorías',
   },
   admin: {
      defaultColumns: ['type'],
      useAsTitle: 'type',
   },
   fields: [
      {
         name: 'type',
         type: 'text',
         label: 'Tipo de categoría',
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
                  return slugify(data?.type ?? '');
               }
            ]
         }
      }
   ]
}