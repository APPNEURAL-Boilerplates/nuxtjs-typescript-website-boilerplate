import { schemaGraph, type SchemaNode } from '~/utils/schema'

export function useSchema(nodes: MaybeRefOrGetter<SchemaNode | SchemaNode[]>) {
  const schema = computed(() => {
    const value = toValue(nodes)
    return schemaGraph(Array.isArray(value) ? value : [value])
  })

  useHead({
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify(schema.value)
      }
    ]
  })

  return { schema }
}
