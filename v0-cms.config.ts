import { z } from "zod"
import { defaultSchema, defineCollection, defineConfig } from "v0-cms/config"

export default defineConfig({
  collections: {
    products: defineCollection({
      label: "Products",
      schema: defaultSchema.extend({
        price: z.number().positive(),
        gender: z.enum(["Women", "Men"]),
        category: z.string().min(1),
        images: z.array(z.string().min(1)).min(1),
        details: z.array(z.string()),
        sizes: z.array(z.string()).min(1),
      }),
    }),
  },
})
