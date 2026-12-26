export type CultureTheme = {
  /** Page colour, and text placed on it. */
  bg: string
  ink: string
  /** Quiet panel colour, and text placed on it. */
  tint: string
  deep: string
}
type Entry = { title: string; text: string }
export type Culture = {
  slug: string
  name: string
  shortName: string
  urdu: string
  headline: string
  summary: string
  statement: string
  pattern: string
  patternNote: string
  peoples: readonly string[]
  crafts: readonly Entry[]
  literature: readonly Entry[]
  music: readonly Entry[]
  places: readonly Entry[]
  search: string
  theme: CultureTheme
}

// An editorial introduction to each region. Names, dates and attributions need
// the Library's subject specialists to approve them before publication.
export const cultures: readonly Culture[] = [
  {
    slug: 'punjab',
    name: 'Punjab',
    shortName: 'Punjab',
    urdu: 'پنجاب',
    headline: 'Five rivers, a thousand songs',
    summary: 'Phulkari thread, Multani blue and the verse of Bulleh Shah and Waris Shah.',
    statement:
      'Punjab takes its name from five rivers. Its poets wrote for the courtyard as much as the court, and their verses are still sung at shrines, weddings and harvests.',
    pattern: 'Phulkari',
    patternNote: 'Phulkari, “flower work”, is embroidered in silk floss from the reverse of the cloth.',
    peoples: ['Punjabi', 'Saraiki', 'Pothwari'],
    crafts: [
      { title: 'Phulkari', text: 'Shawls embroidered in glowing silk floss, traditionally made for weddings and family celebrations.' },
      { title: 'Multani kashi-kari', text: 'Tiles and vessels painted in cobalt and turquoise beneath a clear glaze.' },
      { title: 'Chiniot woodwork', text: 'Carved and brass-inlaid furniture from a city long known for its master carpenters.' },
    ],
    literature: [
      { title: 'Waris Shah', text: 'His Heer, completed in 1766, is the best-known telling of the romance of Heer and Ranjha.' },
      { title: 'Bulleh Shah', text: 'The Kasur poet’s kafis question pride and division in plain, singable Punjabi.' },
      { title: 'Khwaja Ghulam Farid', text: 'The great voice of Saraiki poetry, whose kafis draw on the landscape of the Rohi desert.' },
    ],
    music: [
      { title: 'Dhol and bhangra', text: 'The double-headed dhol drives the dances of harvest and celebration.' },
      { title: 'Qawwali', text: 'Devotional singing heard at the shrines of Lahore, Pakpattan and Multan.' },
      { title: 'Mela Chiraghan', text: 'Lahore’s Festival of Lights gathers at the shrine of the poet Shah Hussain.' },
    ],
    places: [
      { title: 'Lahore Fort and Shalamar Gardens', text: 'Mughal palaces, tilework and terraced water gardens; a World Heritage Site.' },
      { title: 'Taxila', text: 'An ancient centre of learning at a crossroads of the Gandhara world.' },
      { title: 'Rohtas Fort', text: 'A sixteenth-century fortress with massive walls and monumental gates.' },
    ],
    search: 'Punjab',
    theme: { bg: '#F7B21A', ink: '#4A0D28', tint: '#FFEBBD', deep: '#5A1030' },
  },
  {
    slug: 'sindh',
    name: 'Sindh',
    shortName: 'Sindh',
    urdu: 'سندھ',
    headline: 'Printed in indigo, sung by the river',
    summary: 'Ajrak and ralli, the songs of Shah Abdul Latif, and the first cities of the Indus.',
    statement:
      'Along the lower Indus, five thousand years of city life sit beside a living tradition of cloth, clay and song. An ajrak on the shoulders is still a gift of honour.',
    pattern: 'Ajrak',
    patternNote: 'Ajrak is block-printed on both faces of the cloth in stages of resist, indigo and madder.',
    peoples: ['Sindhi', 'Thari', 'Saraiki', 'Urdu-speaking communities'],
    crafts: [
      { title: 'Ajrak', text: 'Block-printed cloth in deep indigo and madder red, ordered by geometry and white resist lines.' },
      { title: 'Ralli', text: 'Patchwork and appliqué quilts made by women, often from cloth that has already had one life.' },
      { title: 'Hala craft', text: 'Glazed pottery and bright lacquer-turned wood from the town of Hala.' },
    ],
    literature: [
      { title: 'Shah Abdul Latif Bhittai', text: 'His collected verse, Shah Jo Risalo, is arranged in surs, each meant to be sung.' },
      { title: 'Sachal Sarmast', text: 'A Sufi poet remembered for writing in several of the languages of his region.' },
      { title: 'Shaikh Ayaz', text: 'A leading voice of modern Sindhi poetry who also translated Latif into Urdu.' },
    ],
    music: [
      { title: 'Alghoza', text: 'Paired wooden flutes played together by a single musician.' },
      { title: 'The singers of Bhit Shah', text: 'Fakirs perform Latif’s poetry with the danburo at his shrine.' },
      { title: 'Sindhi Culture Day', text: 'Each December, ajrak and embroidered topi fill the streets.' },
    ],
    places: [
      { title: 'Mohenjo-daro', text: 'A planned Indus city of brick streets, wells and drains; a World Heritage Site.' },
      { title: 'Makli', text: 'A vast necropolis near Thatta, its tombs carved in stone and clad in tile.' },
      { title: 'Shah Jahan Mosque, Thatta', text: 'A seventeenth-century mosque known for its brickwork and blue tile.' },
    ],
    search: 'Sindh',
    theme: { bg: '#22388F', ink: '#FBE9DF', tint: '#E4E8F8', deep: '#14245A' },
  },
  {
    slug: 'balochistan',
    name: 'Balochistan',
    shortName: 'Balochistan',
    urdu: 'بلوچستان',
    headline: 'Stitched between mountain and sea',
    summary: 'Mirrored needlework, epic ballads and the farming villages of Mehrgarh.',
    statement:
      'Pakistan’s largest province runs from juniper highlands to the Arabian Sea. Its history was carried in ballads, and its patterns by the women who stitched them from memory.',
    pattern: 'Balochi doch',
    patternNote: 'Doch is counted needlework in fine geometric panels, sometimes set with small mirrors.',
    peoples: ['Baloch', 'Brahui', 'Pashtun', 'Hazara'],
    crafts: [
      { title: 'Balochi doch', text: 'Dense geometric embroidery worked on the yoke, cuffs and long pocket of a woman’s dress.' },
      { title: 'Flat-woven rugs', text: 'Kilims, bags and tent bands made for a life on the move.' },
      { title: 'Leather embroidery', text: 'Sandals, belts and saddlery decorated with stitched thread.' },
    ],
    literature: [
      { title: 'Hani and Sheh Mureed', text: 'A classic Balochi epic of love, honour and an unwise promise.' },
      { title: 'Mast Tawakali', text: 'A nineteenth-century poet whose songs to Sammo are still performed.' },
      { title: 'Gul Khan Nasir', text: 'A modern poet and historian who wrote in Balochi, Brahui, Urdu and Persian.' },
    ],
    music: [
      { title: 'Suroz', text: 'The bowed instrument that accompanies Balochi ballads.' },
      { title: 'Do-chapi', text: 'A circling dance set to clapped rhythm and the beat of the dhol.' },
      { title: 'Sibi Mela', text: 'A long-running gathering of livestock, craft and folk performance.' },
    ],
    places: [
      { title: 'Mehrgarh', text: 'One of the earliest known farming settlements in South Asia.' },
      { title: 'Hingol National Park', text: 'Wind-cut rock, mud volcanoes and the pilgrimage to Hinglaj Mata.' },
      { title: 'Ziarat', text: 'Ancient juniper forest and the residency where Quaid-e-Azam spent his final weeks.' },
    ],
    search: 'Balochistan',
    theme: { bg: '#E9552F', ink: '#2B0906', tint: '#FFE0D3', deep: '#6E1B0C' },
  },
  {
    slug: 'khyber-pakhtunkhwa',
    name: 'Khyber Pakhtunkhwa',
    shortName: 'KP',
    urdu: 'خیبر پختونخوا',
    headline: 'Carved in walnut, sung to the rubab',
    summary: 'Swat carving, the verse of Khushal and Rahman Baba, and the Kalash valleys.',
    statement:
      'From the Peshawar valley to the high passes of Chitral, hospitality is law and poetry is common property. A tappa is two lines long, and almost everyone knows one.',
    pattern: 'Swati chip carving',
    patternNote: 'Compass-drawn rosettes appear on the doors, columns and chests of Swat.',
    peoples: ['Pashtun', 'Hindkowan', 'Kho', 'Kalasha', 'Torwali', 'Gawri'],
    crafts: [
      { title: 'Swati woodcarving', text: 'Columns, doors and dowry chests covered in deep-cut rosettes and scrolls.' },
      { title: 'Peshawari chappal', text: 'The cross-strapped leather sandal of Peshawar, now worn across the country.' },
      { title: 'Chitrali wool', text: 'Handwoven shu cloth, rolled and stitched into the familiar pakol.' },
    ],
    literature: [
      { title: 'Khushal Khan Khattak', text: 'Warrior, chief and prolific seventeenth-century poet of Pashto.' },
      { title: 'Rahman Baba', text: 'His gentle Sufi verse makes him among the most loved of Pashto poets.' },
      { title: 'Ghani Khan', text: 'A twentieth-century poet, painter and sculptor of wit and rebellion.' },
    ],
    music: [
      { title: 'Rubab', text: 'A short-necked lute carved from mulberry wood, at the heart of Pashto music.' },
      { title: 'Attan and Khattak dance', text: 'Circling, accelerating dances performed to dhol and surnai.' },
      { title: 'Chilam Joshi', text: 'The Kalasha welcome spring each May with song, dance and offerings of milk.' },
    ],
    places: [
      { title: 'Takht-i-Bahi', text: 'A hilltop Buddhist monastery of Gandhara; a World Heritage Site.' },
      { title: 'Peshawar old city', text: 'Qissa Khwani, the storytellers’ bazaar, and the Mahabat Khan Mosque.' },
      { title: 'Kalash valleys', text: 'Bumburet, Rumbur and Birir, home to a distinct language and faith.' },
    ],
    search: 'Pashto',
    theme: { bg: '#17A673', ink: '#02241A', tint: '#D6F3E5', deep: '#0B4A38' },
  },
  {
    slug: 'gilgit-baltistan',
    name: 'Gilgit-Baltistan',
    shortName: 'GB',
    urdu: 'گلگت بلتستان',
    headline: 'Old paths beneath the highest peaks',
    summary: 'Embroidered caps, Balti epics and the forts of Hunza and Shigar.',
    statement:
      'Where the Karakoram, Himalaya and Hindu Kush meet, travellers have left their words on the rock for centuries. The valleys between hold a remarkable range of languages.',
    pattern: 'Hunza cap embroidery',
    patternNote: 'Women’s caps are worked in counted cross-stitch, in bands of stepped diamonds.',
    peoples: ['Shin', 'Balti', 'Burusho', 'Wakhi', 'Kho'],
    crafts: [
      { title: 'Embroidered caps', text: 'Fine counted cross-stitch in silk, worn with a silver ornament on special days.' },
      { title: 'Sharma', text: 'Hard-wearing rugs woven from goat and yak hair.' },
      { title: 'Pattu', text: 'Warm handspun woollen cloth for the cloaks and caps of a mountain winter.' },
    ],
    literature: [
      { title: 'The epic of Kesar', text: 'A cycle of hero tales shared with Tibet and Ladakh and recited in Balti.' },
      { title: 'Burushaski oral tradition', text: 'Stories and songs in a language with no proven living relative.' },
      { title: 'Words on rock', text: 'Thousands of carvings and inscriptions line the upper Indus near Chilas.' },
    ],
    music: [
      { title: 'Surnai, damal and dadang', text: 'Reed pipe and drums announce guests, dancers and polo teams.' },
      { title: 'Nauroz', text: 'The first days of spring, marked with visits, food and polo.' },
      { title: 'Shandur polo', text: 'Gilgit and Chitral meet each summer on one of the world’s highest polo grounds.' },
    ],
    places: [
      { title: 'Baltit Fort', text: 'The former seat of the rulers of Hunza, watching over Karimabad.' },
      { title: 'Shigar Fort', text: 'A seventeenth-century palace of timber and stone, now carefully restored.' },
      { title: 'K2 and the Baltoro', text: 'The world’s second-highest mountain, 8,611 metres, and its great glacier.' },
    ],
    search: 'Gilgit',
    theme: { bg: '#3CCBD8', ink: '#04303A', tint: '#D8F6F8', deep: '#0A4552' },
  },
  {
    slug: 'azad-jammu-kashmir',
    name: 'Azad Jammu & Kashmir',
    shortName: 'AJK',
    urdu: 'آزاد جموں و کشمیر',
    headline: 'Valleys of shawls, song and scholarship',
    summary: 'Fine needlework, Mian Muhammad Bakhsh, and the ancient seat of Sharda.',
    statement:
      'In the Neelum Valley stand the remains of Sharda, once a celebrated place of learning. The valleys around it are still known for patient hands and long poems.',
    pattern: 'Boteh',
    patternNote: 'The flowering boteh, known elsewhere as paisley, is the signature of the Kashmiri shawl.',
    peoples: ['Pahari', 'Gujjar', 'Kashmiri', 'Mirpuri'],
    crafts: [
      { title: 'Shawl embroidery', text: 'Needlework so fine that a single shawl can take many months.' },
      { title: 'Papier-mâché', text: 'Boxes and trays built from paper pulp, then painted with flowers and birds.' },
      { title: 'Walnut carving', text: 'Chinar leaves and blossoms carved in relief from richly grained walnut.' },
    ],
    literature: [
      { title: 'Mian Muhammad Bakhsh', text: 'The poet of Khari Sharif wrote Saif ul Malook, a journey tale of love and patience.' },
      { title: 'Lal Ded', text: 'A fourteenth-century mystic whose vakhs stand at the beginning of Kashmiri poetry.' },
      { title: 'Habba Khatoon', text: 'Her songs of longing are still sung in Kashmiri.' },
    ],
    music: [
      { title: 'Saif ul Malook recital', text: 'Verses sung in a slow, unmistakable melody at gatherings across the region.' },
      { title: 'Pahari songs', text: 'Songs of seasons, separation and the road, often with flute.' },
      { title: 'Urs at Khari Sharif', text: 'Pilgrims gather each year at the shrine near Mirpur.' },
    ],
    places: [
      { title: 'Sharda', text: 'The remains of an ancient temple and centre of learning in the Neelum Valley.' },
      { title: 'Red Fort, Muzaffarabad', text: 'A riverside stronghold completed in the seventeenth century.' },
      { title: 'Neelum Valley', text: 'Forest, meadow and timber villages above a fast green river.' },
    ],
    search: 'Kashmir',
    theme: { bg: '#F28DB2', ink: '#430A28', tint: '#FFE3EC', deep: '#5A1335' },
  },
]

export const culturePath = (slug: string) => `/cultures/${slug}`
