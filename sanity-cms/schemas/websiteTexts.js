// The fixed texts of the website's pages: headings, buttons, form labels.
// One document per page, with the places the site has and nothing else, so an
// editor can change every word and never the layout: plain text, a length that
// fits, no formatting. The list comes from the website itself
// (lib/websiteTextList.js). A new document starts with today's texts; an empty
// field shows the website's own text again.

import TEXTS from '../lib/websiteTextList.js'
import {textProblem} from '../lib/websiteTextRules.js'

const typeName = (page) => `texts${page[0].toUpperCase()}${page.slice(1)}`
const documentId = (page) => `texts-${page}`

/** The pages in the menu's order: their document type, fixed document id and name. */
export const WEBSITE_TEXT_PAGES = Object.entries(TEXTS).map(([page, {title}]) => ({
  type: typeName(page),
  id: documentId(page),
  title,
}))

export const WEBSITE_TEXT_TYPES = WEBSITE_TEXT_PAGES.map(({type}) => type)

// As many lines as the longer language needs, so both are read whole and stand level.
const lines = (entry) => Math.min(18, Math.ceil(Math.max(entry.en.length, entry.de.length) / 30))

const language = (entry, name, title) => ({
  name,
  title,
  type: lines(entry) > 1 ? 'text' : 'string',
  ...(lines(entry) > 1 && {rows: lines(entry)}),
  placeholder: entry[name],
  initialValue: entry[name],
  validation: (Rule) => Rule.custom((value) => textProblem(value, entry) ?? true),
})

const field = ([name, entry], fieldset) => ({
  name,
  title: entry.label,
  type: 'object',
  fieldset,
  description: entry.note,
  options: {columns: 2},
  fields: [language(entry, 'en', 'English'), language(entry, 'de', 'German')],
})

export default Object.entries(TEXTS).map(([page, {title, address, texts}]) => {
  const groups = [...new Set(Object.values(texts).map(({group}) => group))]
  const groupName = (group) => `group${groups.indexOf(group)}`
  return {
    name: typeName(page),
    title: `Texts: ${title}`,
    type: 'document',
    fieldsets: groups.map((group, index) => ({
      name: groupName(group),
      title: group,
      ...(index === 0 && {
        description: `The texts of the page ${address}. Change the words and publish; the website follows after about a minute. An empty field shows the website's own text, the one in grey.`,
      }),
    })),
    fields: Object.entries(texts).map((text) => field(text, groupName(text[1].group))),
    preview: {select: {id: '_id'}, prepare: () => ({title})},
  }
})
