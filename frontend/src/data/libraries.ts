export type LibraryPlace = {
  id: string
  city: string
  /** Longitude, latitude. */
  at: readonly [number, number]
  side: 'left' | 'right'
  libraries: readonly { name: string; text: string; source: string }[]
}

// Notable public libraries, with the source each note was taken from.
export const libraryPlaces: readonly LibraryPlace[] = [
  { id: 'islamabad', city: 'Islamabad', at: [73.09, 33.73], side: 'right', libraries: [
    { name: 'National Library of Pakistan', text: 'The country’s legal depository, opened on Constitution Avenue in 1993.', source: 'https://nlp.gov.pk/about_nlp.html' },
  ] },
  { id: 'lahore', city: 'Lahore', at: [74.33, 31.55], side: 'right', libraries: [
    { name: 'Punjab Public Library', text: 'Set up by government order in 1884. Its first home, the Baradari of Wazir Khan, is still a reading room.', source: 'https://gppl.punjab.gov.pk/history' },
    { name: 'Quaid-e-Azam Library', text: 'Two Victorian halls in Bagh-e-Jinnah, joined and opened as a library on 25 December 1984.', source: 'https://thenews.com.pk/tns/detail/556488-gymkhana-library' },
  ] },
  { id: 'karachi', city: 'Karachi', at: [67.05, 24.9], side: 'left', libraries: [
    { name: 'Liaquat Memorial Library', text: 'Once merged with the National Library. It took back its own name when the capital moved to Islamabad.', source: 'https://archives.sindhculture.gov.pk/?p=643' },
  ] },
  { id: 'hyderabad', city: 'Hyderabad', at: [68.37, 25.39], side: 'right', libraries: [
    { name: 'Shamsul Ulema Daudpota Library', text: 'Named after the scholar whose family gave his books to the library in 1971.', source: 'https://culturelibraries.blogspot.com/p/list-of-libraries.html' },
  ] },
  { id: 'bahawalpur', city: 'Bahawalpur', at: [71.68, 29.39], side: 'right', libraries: [
    { name: 'Central Library', text: 'The foundation stone was laid in March 1924. It is described as the second largest library in Punjab.', source: 'https://www.dawn.com/news/1338803' },
  ] },
  { id: 'quetta', city: 'Quetta', at: [67.0, 30.19], side: 'left', libraries: [
    { name: 'Quaid-e-Azam Library', text: 'A busy public library on Adalat Road, with portraits of poets and leaders on its outer walls.', source: 'https://www.dawn.com/news/1365063' },
  ] },
  { id: 'peshawar', city: 'Peshawar', at: [71.55, 34.01], side: 'left', libraries: [
    { name: 'Directorate of Archives and Libraries', text: 'Grew from a record office opened in the 1940s, and took charge of public libraries in 1990.', source: 'https://www.kpdal.gov.pk' },
  ] },
  { id: 'gilgit', city: 'Gilgit', at: [74.31, 35.92], side: 'right', libraries: [
    { name: 'Municipal Library', text: 'Housed in the former residence of John Biddulph, with books and manuscripts from before partition.', source: 'https://dawn.com/news/1398476' },
  ] },
  { id: 'muzaffarabad', city: 'Muzaffarabad', at: [73.47, 34.37], side: 'right', libraries: [
    { name: 'Khurshid National Library', text: 'A public library whose management became the pattern for new libraries planned in Azad Jammu & Kashmir.', source: 'https://pakistanpressfoundation.org/comprehensive-plan-to-establish-latest-libraries-in-ajk-launched' },
  ] },
]
