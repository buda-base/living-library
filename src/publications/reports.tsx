import type { ReactNode } from "react"

/*
 * The BDRC Deep Fields field reports, as each PDF prints them: version, date,
 * status counts and page count are copied from the reports, the description is
 * drawn from each abstract. All sixteen as sent on 9 December 2026.
 *
 * Files live in public/assets/deep-fields/: pdf/<pdf> and covers/fr0N-cover.jpg
 * (page 1 at 520px). The version is part of each PDF's name, so a new version
 * means a new file and a new `pdf` here.
 */

export const DF_ASSETS = "/assets/deep-fields"

export const ZENODO_COMMUNITY = "https://zenodo.org/communities/bdrc"

export type Contributor = { name: string; role: string }

export type FieldReport = {
  number: number
  pdf: string
  version: string
  date: string
  title: ReactNode
  subtitle?: ReactNode
  byline: Contributor[]
  description: ReactNode
  signals: number
  followedUp: number
  pages: number
}

export const pdfHref = (r: FieldReport) => `${DF_ASSETS}/pdf/${r.pdf}`
export const coverSrc = (r: FieldReport) =>
  `${DF_ASSETS}/covers/fr${String(r.number).padStart(2, "0")}-cover.jpg`

const BYLINE: Contributor[] = [
  { name: "Prasenā", role: "probe" },
  { name: "Gregory Forgues", role: "principal investigator" },
]

/** The batch of 9 December 2026 (reports 9 to 16), introduced on its own on the page. */
export const LATEST_FROM = 9

export const REPORTS: FieldReport[] = [
  {
    number: 1,
    pdf: "2026-df-fr01-sa-bcad-v2.1.pdf",
    version: "v2.1",
    date: "9 December 2026",
    title: "A Chinese-Shaped Tree with Indian Labels",
    subtitle: <>The Origins of the Tibetan <span className="rm">sa bcad</span> Reconsidered with Corpus Evidence</>,
    byline: BYLINE,
    description: "In 1989 Steinkellner proposed a Chinese origin for the Tibetan sa bcad, the numbered outline of a commentary. This report tests that proposal against the Chinese and Sanskrit originals and against counts of division formulas. Its inference is that the form is Chinese and reached Tibetan by 824 and that the later practice is a Tibetan synthesis. One signal has been followed up by a person and is confirmed: the Derge print of D4017 names the act of division sa bcad pa at folio 280a. This settles what the print reads but does not date the word.",
    signals: 47,
    followedUp: 1,
    pages: 48,
  },
  {
    number: 2,
    pdf: "df-fr02-usnisavijaya-v2.1.pdf",
    version: "v2.1",
    date: "9 December 2026",
    title: "One Dhāraṇī, Three Canons",
    subtitle: "The Uṣṇīṣavijayā Texts in the Tibetan, Chinese, and Pali Corpora",
    byline: BYLINE,
    description: "By the title of its Tibetan sūtra, the Uṣṇīṣavijayā dhāraṇī is the dhāraṇī that purifies all bad destinies. Texts of the dhāraṇī stand in the Tibetan and Chinese canons. The Pali canon, as far as it was searched, has no text of it. This report follows one question through the three canons: what the people who used the text took to be its right words. No Urtext was found. None of the users of the text whose words on the point were read accepted that the dhāraṇī had no right form.",
    signals: 3_531,
    followedUp: 0,
    pages: 1031,
  },
  {
    number: 3,
    pdf: "2026-df-fr03-dzogchen-and-neighbours-v4.3.pdf",
    version: "v4.3",
    date: "9 December 2026",
    title: "The Great Perfection and Its Neighbors",
    subtitle: "Chan, Śaiva Texts, the Great Seal and the Old Tantras",
    byline: BYLINE,
    description: "The Great Perfection (rDzogs chen) has been compared with Chinese Chan, the nondual Śaiva traditions of India, the Great Seal (Mahāmudrā), and the rNying ma tantras of Mahāyoga and Anuyoga. This report puts the four comparisons on one footing and asks of each whether the likeness is incidental, a matter of descent, or something between the two. The texts point to five kinds of relation, not equally strong. Two of the thirty-eight Mind Series tantras are read here as recasting Tibetan Chan material in verse. The report fixes no date for any borrowing.",
    signals: 629,
    followedUp: 0,
    pages: 98,
  },
  {
    number: 4,
    pdf: "2026-df-fr04-dzogchen-traditions-and-early-authors-v2.2.pdf",
    version: "v2.2",
    date: "9 December 2026",
    title: "Where the Great Perfection Traditions Meet, and Where the Early Authors Stand",
    byline: BYLINE,
    description: "The Great Perfection is read here as the series and cycles in which it came down, from the Mind Series to the Seventeen Tantras and the Heart Essence, with their Bon counterparts. The report asks how these traditions sit beside one another, in what order their language appears in writing that can be dated, and what part the early Tibetan authors played. No early author tested stands before or among a tradition's first dated witnesses. The probe could not settle which text borrowed from which.",
    signals: 772,
    followedUp: 0,
    pages: 126,
  },
  {
    number: 5,
    pdf: "2026-df-fr05-great-perfection-formation-v2.2.pdf",
    version: "v2.2",
    date: "9 December 2026",
    title: "What Was There Before",
    subtitle: "How the Great Perfection Traditions Took Shape",
    byline: BYLINE,
    description: "This report asks whether the special words, images, verses, and texts of the Great Perfection traditions were already in use in other writings when each tradition first appears, or whether each arrived as a block. Seven cycles were tested. Before 1150 the dated record holds only two Buddhist texts, so it cannot show the order in which this language arose. In the report's reading, a tradition can be sudden in its set phrases and its name and still share its words with writings already in use.",
    signals: 767,
    followedUp: 0,
    pages: 141,
  },
  {
    number: 6,
    pdf: "2026-df-fr06-great-perfection-network-v2.1.pdf",
    version: "v2.1",
    date: "9 December 2026",
    title: "Texts Ahead of Their Lines",
    subtitle: "The Early Network of the Great Perfection, Buddhist and Bon, 850–1400",
    byline: BYLINE,
    description: "Were there people, dated before a tradition's first witness, through whom its components could have reached it? This report asks that question of a network of 975 persons, Buddhist and Bon. Before 1200 the record of people is thin where the tests need it, so no specific route could be shown. In the record, the line of the Bi ma snying thig first passes its material to someone outside it in 1334, when Kumārarāja gives it to Klong chen pa. That is 121 to 165 years after the first witnesses of the Seventeen Tantras and the early Seminal Heart.",
    signals: 352,
    followedUp: 0,
    pages: 87,
  },
  {
    number: 7,
    pdf: "2026-df-fr07-great-perfection-great-seal-idiom-v2.1.pdf",
    version: "v2.1",
    date: "9 December 2026",
    title: "Words That Free Themselves",
    subtitle: "The Idiom the Great Perfection Shares with the Great Seal",
    byline: BYLINE,
    description: <>This report asks where Tibetan meditation language about thoughts freeing themselves (<i>rang grol</i>) comes from, where it first survives, and which way it traveled between the Great Seal and the Great Perfection. Its probable answer is Tibetan wording drawing on Indic ideas, with the comparison at Saraha's verses 59 and 99 still provisional. The earliest held manuscript attestation comes from Tibetan Chan writing placed in the ninth to tenth centuries. No single direction is shown for the idiom.</>,
    signals: 859,
    followedUp: 0,
    pages: 151,
  },
  {
    number: 8,
    pdf: "2026-df-fr08-great-perfection-new-findings-v2.2.pdf",
    version: "v2.2",
    date: "9 December 2026",
    title: "Exploring the History of the Great Perfection Traditions",
    subtitle: "New Findings",
    byline: BYLINE,
    description: "Four field reports on the Great Perfection traditions left places they could not reach, such as passages nobody opened and texts held only as images. This report gathers thirty leads, reads the passages it reaches, and searches the scholarship for what it already says. In its reading, twelve leads change the record of a text. Of thirteen Bon instruction texts assigned 1169 by their place in a volume, four say that g.Yor po Me dpal set down the work or parts of it. Other leads come to nothing, and the report says so.",
    signals: 409,
    followedUp: 0,
    pages: 78,
  },
  {
    number: 9,
    pdf: "2026-df-fr09-models-of-liberation-v1.2.pdf",
    version: "v1.2",
    date: "9 December 2026",
    title: "Models of Liberation",
    subtitle: "What the Vocabulary of Liberation Shows about the Great Perfection Sections, Buddhist and Bon",
    byline: BYLINE,
    description: "This report profiles 502 canonical works of the Great Perfection, from the rNying ma rgyud ’bum and the Bon mDzod, by the words of their model of liberation: their terms for the ground, error, the path, freedom, death and the fruit. The lexicon tells the Mind Series from the Seventeen Tantras in seventy of seventy-one works, but it tells the thirteen catalog sections apart no better than random lexicons. The test for texts that bridge two sections failed its own check, so none is named. sPyi ti forms a group of its own in all 200 resamples.",
    signals: 347,
    followedUp: 0,
    pages: 67,
  },
  {
    number: 10,
    pdf: "2026-df-gdangs-mdangs-v1.2.pdf",
    version: "v1.2",
    date: "9 December 2026",
    title: "Two Spellings, Two Orders",
    subtitle: <><span className="rm">gdangs</span> and <span className="rm">mdangs</span> in the Great Perfection Literature</>,
    byline: BYLINE,
    description: <>Tibetan writes two words one letter apart, <i>gdangs</i> and <i>mdangs</i>, and the Great Perfection literature uses both for the radiance of awareness. Outside the doctrine they are different words, kept apart. Inside it the report reads them as one word written two ways, the spelling following the collection, the edition and the witness. Yet three passages of the tantras set them in order, <i>gdangs</i> the radiance at its source and <i>mdangs</i> the sheen on it, and Longchenpa names them the other way round, while writing <i>gdangs</i> in about 96 percent of his own doctrinal uses.</>,
    signals: 307,
    followedUp: 0,
    pages: 59,
  },
  {
    number: 11,
    pdf: "2026-df-fr11-yid-kyi-dran-pa-v1.1.pdf",
    version: "v1.1",
    date: "9 December 2026",
    title: "Six Kinds of Mindfulness",
    subtitle: <>Longchenpa’s <span className="rm">yid kyi dran pa</span> and the Verdicts He Inherited</>,
    byline: BYLINE,
    description: <>In his <i>Theg mchog mdzod</i> Longchenpa sets out six kinds of mindfulness of the thinking mind, <i>yid kyi dran pa</i>. Their words come from two items of the Abhidharma, and earlier Tibetan texts gave three of those minds opposite verdicts: the expressive power of wisdom in one text, a source of delusion in another. The tests of what predicts a text’s verdict returned failures and an inconclusive result. The report reads Longchenpa’s six as a classification that gives each earlier verdict a place, and offers a history of the verdicts in four stages as one possibility.</>,
    signals: 776,
    followedUp: 0,
    pages: 114,
  },
  {
    number: 12,
    pdf: "2026-df-fr12-files-shelves-and-sections-v2.1.pdf",
    version: "v2.1",
    date: "9 December 2026",
    title: "Files, Shelves, and Sections",
    subtitle: "How the rNying ma rgyud ’bum and the Bon Tantra and Great Perfection Collections Are Put Together",
    byline: BYLINE,
    description: <>This report studies how two libraries are put together: the 924 files of the transcription of the rNying ma rgyud ’bum, and the 356 files of the Bon Kanjur’s tantra and Great Perfection shelves. Each file is mapped by its vocabulary, the wording it shares and the names it mentions, and the places the maps mark are read by two model readers working apart. A file is not a work. In both libraries shared wording inside a shelf is 11.7 times that between shelves, and three pairs of files were read as one work standing in both libraries, with <i>bon</i> on one side where the other has <i>chos</i>.</>,
    signals: 890,
    followedUp: 0,
    pages: 151,
  },
  {
    number: 13,
    pdf: "2026-df-fr13-one-file-ten-discourses-v1.1.pdf",
    version: "v1.1",
    date: "9 December 2026",
    title: "One File, Ten Discourses",
    subtitle: <>The <span className="rm">mDo bcu</span> of the rNying ma rgyud ’bum, Its Copies, and Its Bon Counterparts</>,
    byline: BYLINE,
    description: <>An earlier report left one file of the rNying ma rgyud ’bum, NG008.002, undecided between one work and twelve. Read by two model readers working apart, it holds one work: one title, one homage, ten <i>mdo</i> listed by number, each followed by its commentary. A manuscript volume holds a second complete copy. Four of the ten parts have counterparts in four small Bon tantras, where <i>bon</i> stands for <i>chos</i> at 85 places without exception. Nothing in the study gives an author, a date, or a direction between the two libraries.</>,
    signals: 523,
    followedUp: 0,
    pages: 80,
  },
  {
    number: 14,
    pdf: "2026-df-fr14-kun-byed-rgyal-po-witnesses-v1.2.pdf",
    version: "v1.2",
    date: "9 December 2026",
    title: "A Stemma without a Root",
    subtitle: <>The Witnesses of the <span className="rm">Kun byed rgyal po</span>, Their Families, and a Team of Key Witnesses</>,
    byline: BYLINE,
    description: <>This report weighs the copies of the <i>Kun byed rgyal po</i> (Toh 828) before the tantra is translated. Twenty-seven copies were collated over all eighty-four chapters, and they divide at 7,430 places. They fall into two sides, the Kangyurs and printed editions against the manuscripts of the rNying ma rgyud ’bum, and into families that hang on a tree with no root, so no stemma of single copies can be drawn. The report names a team of key witnesses for the translation: D, V, Q, Gtb and Gtk.</>,
    signals: 874,
    followedUp: 0,
    pages: 141,
  },
  {
    number: 15,
    pdf: "2026-df-fr15-thod-rgal-word-and-practice-v1.2.pdf",
    version: "v1.2",
    date: "9 December 2026",
    title: "The Word and the Practice",
    subtitle: <>Two Histories of <span className="rm">thod rgal</span> in the Early Great Perfection</>,
    byline: BYLINE,
    description: <>Are the history of the word <i>thod rgal</i> and the history of the practice of vision it names in the later Great Perfection one history or two? The word is old and means skipping steps, in the Vinaya, the Abhidharma and the dated Tibetan masters. In the documents by authors dated to 1250 or earlier that the study read, it never stands with <i>khregs chod</i> and never names a practice of vision. The tantras of the outer and inner cycles hold pieces of the practice, such as the water lamp, the channels and the sky, without the assembled practice or the pair.</>,
    signals: 1_315,
    followedUp: 0,
    pages: 172,
  },
  {
    number: 16,
    pdf: "2026-df-fr16-what-remains-when-india-is-subtracted-v1.1.pdf",
    version: "v1.1",
    date: "9 December 2026",
    title: "What Remains When India Is Subtracted?",
    subtitle: <>Questions on Method and Reading in Flavio Geisshuesler’s <span className="rm">Tibetan Sky-Gazing Meditation</span></>,
    byline: BYLINE,
    description: <>This report raises questions on the method and on four readings of <i>The Tibetan Sky-Gazing Meditation and the Pre-History of Great Perfection Buddhism</i> (2024), which holds <i>thod rgal</i> to be an indigenous Tibetan practice and renders its name “Skullward Leap.” The book asks a real question and prints its Tibetan, so that a reader can check it. Its two weightiest claims of absence give no search terms or counts, the Tibetan Kālacakratantra teaches a gaze at the cloudless sky, and none of the steps to “Skullward Leap” rests on a Great Perfection passage that explains the name.</>,
    signals: 330,
    followedUp: 0,
    pages: 52,
  },
]
