import { landmarks } from './landmarks'
import type { Landmark } from './landmarks'

/** The symbol of a region that sails on the homepage river, with its short story. */
export type RegionSymbol = { landmark: Landmark; name: string; urdu: string; story: readonly string[]; more: readonly string[] }

const details: Record<string, Omit<RegionSymbol, 'landmark'>> = {
  sindh: {
    name: 'Yaktaro', urdu: 'یکتارو',
    story: ['A gourd, a long neck and a single string. That is all a wandering singer needs.', 'Across Sindh, fakirs keep its steady note going with one finger while they sing Sufi verse, often with wooden clappers in the other hand.'],
    more: ['Ajrak', 'Sindhi topi', 'Alghoza', 'Indus dolphin'],
  },
  balochistan: {
    name: 'Suroz', urdu: 'سروز',
    story: ['The suroz stands upright and is played with a bow. Its body is carved from one piece of wood.', 'It travels beside the singer of Balochi ballads, whose tales of love, honour and war can fill a whole night.'],
    more: ['Balochi embroidery', 'Camel', 'Juniper tree'],
  },
  punjab: {
    name: 'Dhol', urdu: 'ڈھول',
    story: ['Two skins, two sticks. The heavy one makes the deep beat, and the thin one makes it dance.', 'The dhol calls people to weddings, harvests and melas, and its rhythm carries the dhamaal at the shrines.'],
    more: ['Phulkari', 'Charkha', 'Wheat', 'Multani blue pottery'],
  },
  library: {
    name: 'Book and qalam', urdu: 'کتاب اور قلم',
    story: ['Before print, every book began with a reed cut at a slant and dipped in ink. The qalam wrote Pakistan’s manuscripts, letter by letter.', 'The National Library keeps 580 of them, beside the printed record of the whole country.'],
    more: ['Inkpot', 'Calligraphy'],
  },
  islamabad: {
    name: 'Pakistan Monument', urdu: 'یادگارِ پاکستان',
    story: ['Four large petals stand for the provinces and three smaller ones for the territories. Together they open like a flower on the hill of Shakarparian.', 'The monument was inaugurated in 2007. Scenes from the country’s history are carved on its inner walls.'],
    more: ['Margalla Hills', 'Saidpur pottery'],
  },
  'khyber-pakhtunkhwa': {
    name: 'Rubab', urdu: 'رباب',
    story: ['A rubab is carved from a block of mulberry wood and covered with skin. Extra strings beneath the melody ring on their own.', 'Its warm voice belongs to the hujra, where guests, poetry and music share one evening.'],
    more: ['Peshawari chappal', 'Pakol', 'Qehwa'],
  },
  'azad-jammu-kashmir': {
    name: 'Bansuri and chinar', urdu: 'بانسری اور چنار',
    story: ['A length of bamboo with a few holes, and a shepherd’s breath. The flute follows the Pahari songs of seasons and separation.', 'In autumn the chinar turns red, and its leaf returns in the shawls and carved walnut of the region.'],
    more: ['Santoor', 'Kashmiri shawl', 'Walnut carving'],
  },
  'gilgit-baltistan': {
    name: 'Surnai and damal', urdu: 'سرنائی اور دمل',
    story: ['The surnai is a loud reed pipe. The damal is a pair of kettledrums.', 'Joined by the dadang drum, they greet guests, lead the dancers and drive the polo teams forward.'],
    more: ['Hunza cap', 'Polo', 'Yak', 'K2'],
  },
}
export const symbols: readonly RegionSymbol[] = landmarks.map((landmark) => ({ landmark, ...details[landmark.slug] }))
export const symbolUrl = (slug: string) => `${import.meta.env.BASE_URL}images/symbols/${slug}.svg`
