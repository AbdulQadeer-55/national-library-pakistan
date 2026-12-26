import { libraryPicture } from './pictures'
import type { Picture } from './pictures'

export type Folio = { picture: Picture; title: string; note: string }

const commons = 'https://commons.wikimedia.org/wiki/File:'
function folio(file: string, width: number, height: number, title: string, note: string, alt: string, credit: string, license: string, page: string): Folio {
  const url = (size: number) => `${import.meta.env.BASE_URL}images/folios/${file}-${size}.webp`
  return {
    title,
    note,
    picture: { id: 'folio-' + file, src: url(1600), srcSet: `${url(640)} 640w, ${url(1000)} 1000w, ${url(1600)} 1600w`, thumb: url(640), width, height, alt, caption: title, credit, license, source: commons + page },
  }
}
const met = 'The Metropolitan Museum of Art'

// Public-domain examples of the manuscript tradition. None is identified as
// belonging to the National Library of Pakistan; the viewer says so.
export const folios: readonly Folio[] = [
  folio('calligraphy', 1600, 2470, 'Calligraphy by Mir Ali Heravi', 'Persian verse in nastaliq, set in gold flowers on blue for an album of the emperor Shah Jahan.', 'Diagonal lines of nastaliq calligraphy inside a wide blue border of gold flowers', met, 'CC0', '%22Portrait_of_Maharaja_Bhim_Kanwar%22,_Folio_from_the_Shah_Jahan_Album_MET_DP248897.jpg'),
  folio('hornbill', 1600, 1090, 'A great hornbill', 'Painted by Ustad Mansur, the court artist known for his birds and flowers. Shah Jahan Album.', 'Painting of a hornbill on a rock, framed by a border of flowers', met, 'CC0', '%22Great_Hornbill%22,_Folio_from_the_Shah_Jahan_Album_MET_DP246533.jpg'),
  folio('lahore', 1600, 2673, 'The young Akbar visits a hermit', 'A page of the Akbarnama from the imperial workshop at Lahore.', 'Crowded painting of courtiers beneath large trees, with a hermit at the centre', 'Chester Beatty Library, Dublin', 'Public domain', 'Akbar_bei_Baba_Bilas.jpg'),
  folio('flowers', 1600, 2444, 'Verses among flowers', 'Lines attributed to Sultan Ali Mashhadi, surrounded by poppies, irises and lilies.', 'Three blocks of calligraphy inside a border of painted flowers', met, 'CC0', '%22Dervish_With_a_Lion%22,_Folio_from_the_Shah_Jahan_Album_MET_DP164661.jpg'),
  {
    title: 'Opening pages of a Shahnameh',
    note: 'A double page in gold and lapis introduces Firdausi’s epic. Qazvin, about 1577.',
    picture: libraryPicture('manuscripts/safavid-frontispiece.webp', 'Illuminated double page with gold and blue borders around Persian verse', 2560, 1873),
  },
  folio('blackbuck', 1600, 2384, 'A blackbuck', 'By Manohar, between two lines of verse. Shah Jahan Album.', 'Painting of a blackbuck between panels of calligraphy, bordered with flowers', met, 'CC0', '%22Black_Buck%22,_Folio_from_the_Shah_Jahan_Album_MET_DT4811.jpg'),
  {
    title: 'A story from the Shahnameh of Shah Tahmasp',
    note: 'Verse in nastaliq above a gathering in a garden, on gold-flecked paper. Tabriz, about 1525.',
    picture: libraryPicture('manuscripts/shahnameh-folio.webp', 'Manuscript page with Persian verse above a painted garden scene', 1360, 1800),
  },
]
