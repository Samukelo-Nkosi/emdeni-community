import type { StructureResolver } from 'sanity/structure'

const singletonTypes = ['homePage', 'siteSettings']

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Emdeni Community')
    .items([
      S.listItem()
        .title('Home page')
        .id('homePage')
        .child(S.document().schemaType('homePage').documentId('homePage')),
      S.listItem()
        .title('Site settings')
        .id('siteSettings')
        .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (item) => !singletonTypes.includes(item.getId() as string),
      ),
    ])