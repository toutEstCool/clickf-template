import { defineConfig } from 'orval'

export default defineConfig({
  clickfood: {
    input: {
      target: 'https://stage.clickfood.pro/api/v2/swagger/doc.json',
    },
    output: {
      mode: 'tags-split',
      target: 'src/shared/api/generated/endpoints',
      schemas: 'src/shared/api/generated/schemas',
      client: 'react-query',
      mock: false,
      clean: true,
      prettier: true,
      override: {
        mutator: {
          path: 'src/shared/api/mutator.ts',
          name: 'customInstance',
        },
        query: {
          useQuery: true,
          useMutation: true,
          signal: true,
        },
        zod: {
          strict: {
            response: true,
          },
        },
      },
    },
  },
})
