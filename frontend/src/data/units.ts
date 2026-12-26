// Photographs and organogram posts for each department page. Stock photographs
// are captioned as illustrative by the slideshow.
export const unitPhotos: Record<string, readonly (readonly [string, string])[]> = {
  'director-technical': [['collections/archive-aisle.webp', 'A lit aisle between tall shelves'], ['students/research-desk.webp', 'A reader at a desk'], ['digital-services/digital-research.webp', 'Readers with books and laptops']],
  'administration-section': [['heritage/classic-library.webp', 'Wooden shelves around a reading hall'], ['students/study-group.webp', 'Readers working among full shelves'], ['heritage/reading-room.webp', 'Full shelves beside a bright reading room']],
  'cash-accounts': [['collections/vintage-books.webp', 'Stacked books with worn page edges'], ['heritage/heritage-reading.webp', 'Open books on a table'], ['collections/rare-books-detail.webp', 'Old bindings with handwritten labels']],
  'national-bibliographical-unit': [['collections/collection-shelves.webp', 'Rows of books on library shelves'], ['collections/rare-books-detail.webp', 'Old bindings with handwritten labels'], ['collections/vintage-books.webp', 'Stacked books with worn page edges']],
  'serial-division': [['digital-services/book-digitization.webp', 'A printed page being scanned by hand'], ['collections/archive-aisle.webp', 'A lit aisle between tall shelves'], ['heritage/reading-room.webp', 'Full shelves beside a bright reading room']],
  'delivery-books-newspapers': [['collections/vintage-books.webp', 'Stacked books with worn page edges'], ['collections/collection-shelves.webp', 'Rows of books on library shelves'], ['digital-services/book-digitization.webp', 'A printed page being scanned by hand']],
  'collection-development': [['heritage/reading-room.webp', 'Full shelves beside a bright reading room'], ['collections/archive-aisle.webp', 'A lit aisle between tall shelves'], ['collections/collection-shelves.webp', 'Rows of books on library shelves'], ['heritage/heritage-reading.webp', 'Open books on a table']],
  conservation: [['digital-services/book-digitization.webp', 'A printed page being scanned by hand'], ['collections/rare-books-detail.webp', 'Old bindings with handwritten labels'], ['collections/vintage-books.webp', 'Worn page edges of old volumes'], ['collections/antique-display.webp', 'An ornamented book open among old bindings']],
  'reader-services': [['students/quiet-reading.webp', 'A reader beside the shelves'], ['students/study-group.webp', 'Readers working among full shelves'], ['students/research-together.webp', 'Students with books and laptops'], ['heritage/classic-library.webp', 'Wooden shelves around a reading hall']],
  'record-creation': [['students/research-desk.webp', 'A reader at a desk'], ['collections/collection-shelves.webp', 'Rows of books on library shelves'], ['digital-services/digital-research.webp', 'Readers with books and laptops']],
  'digital-information': [['digital-services/digital-research.webp', 'Readers with books and laptops'], ['digital-services/book-digitization.webp', 'A printed page being scanned by hand'], ['students/research-together.webp', 'Students with books and laptops']],
  'computer-section': [['students/research-together.webp', 'Students with books and laptops'], ['digital-services/digital-research.webp', 'Readers with books and laptops'], ['digital-services/book-digitization.webp', 'A printed page being scanned by hand']],
  'rare-books': [['collections/antique-display.webp', 'An ornamented book open among old bindings'], ['collections/rare-books-detail.webp', 'Old bindings with handwritten labels'], ['collections/vintage-books.webp', 'Worn page edges of old volumes']],
}

/** Department page to the post that leads it in the official organogram. */
export const unitPosts: Record<string, string> = {
  'director-technical': 'technical-services',
  'administration-section': 'establishment',
  'cash-accounts': 'cash-accounts',
  'national-bibliographical-unit': 'nbu',
  'serial-division': 'serial-section',
  'delivery-books-newspapers': 'dbnb',
  'collection-development': 'collection-development',
  conservation: 'binding-fumigation',
  'reader-services': 'readers-services',
  'computer-section': 'computer-programmer',
  'rare-books': 'rare-books',
}

export const unitWork: Record<string, { lead: string; points: readonly string[] }> = {
  'director-technical': { lead: 'Coordinates the technical side of the Library, from acquisition to digitization.', points: ['ISBN, planning, training and international cooperation', 'Computer and digitization work', 'Security of the building and collections'] },
  'administration-section': { lead: 'Keeps the institution running through administrative support and coordination.', points: ['Establishment matters', 'Administrative support', 'Coordination between sections'] },
  'cash-accounts': { lead: 'Looks after the Library’s accounts and finances.', points: ['Accounts', 'Financial administration'] },
  'national-bibliographical-unit': { lead: 'Writes the record of what Pakistan publishes.', points: ['The Pakistan National Bibliography, 1947 to 2023', 'National bibliographic control'] },
  'serial-division': { lead: 'Keeps the country’s newspapers, journals and magazines in order.', points: ['56,000 bound newspaper volumes', '380 current newspaper titles', '1,300 magazines and journals each month'] },
  'delivery-books-newspapers': { lead: 'Receives the copies that publishers deposit by law.', points: ['Legal deposit of books, newspapers and serials', 'Publisher enquiries', 'Deposit within 30 days of publication, as published'] },
  'collection-development': { lead: 'Chooses and acquires what joins the shelves.', points: ['Purchases and gifts', 'International deposits', 'Personal collections and legal deposits'] },
  conservation: { lead: 'Gives fragile paper a longer life.', points: ['A conservation laboratory and bindery', 'Treatment against insect damage', 'Microfilming of manuscripts'] },
  'reader-services': { lead: 'The people who help you find, borrow and understand.', points: ['Reference and study facilities', 'Membership', 'Photocopying, microfilming and internet access for eligible members'] },
  'record-creation': { lead: 'Describes each item so that a search can find it.', points: ['Catalogue records', 'Shared bibliographic standards'] },
  'digital-information': { lead: 'Helps readers work with digital sources, on the ground floor.', points: ['Digital information and research facilities', 'Access to the online catalogue'] },
  'computer-section': { lead: 'Builds and runs the Library’s website, systems and network.', points: ['Website and online services', 'Information technology support', 'Digital infrastructure'] },
  'rare-books': { lead: 'Cares for the oldest and most unusual items in the building.', points: ['About 10,000 rare books', '580 manuscripts', 'Urdu, Arabic and Persian holdings, and special donations'] },
}
