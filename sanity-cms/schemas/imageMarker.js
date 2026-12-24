export default {
  name: 'imageMarker',
  title: 'Image Group',
  type: 'object',
  fields: [
    {
      name: 'reference',
      title: 'Image Group Reference',
      type: 'string',
      options: {
        // 1–4 are the fixed sets, 5 and up the groups added below them, in their order
        list: Array.from({length: 40}, (_, index) => ({
          title: `Images ${index + 1}`,
          value: `images${index + 1}`
        }))
      },
      validation: Rule => Rule.required()
    }
  ],
  preview: {
    select: {
      reference: 'reference'
    },
    prepare({reference}) {
      const groupNum = reference?.match(/images(\d+)/)?.[1]
      return {
        title: groupNum ? `📷 Image Group ${groupNum}` : '📷 Image Group',
        subtitle: 'Images appear here'
      }
    }
  }
}

