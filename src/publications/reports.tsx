import type { ReactNode } from "react"

/*
 * The BDRC Deep Fields field reports, as each PDF prints them: version, date,
 * status counts and page count are copied from the reports, the description is
 * drawn from each abstract (mockups/deep-fields-reports/index.html).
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

export const REPORTS: FieldReport[] = [
  {
    number: 1,
    pdf: "2026-df-fr01-sa-bcad-v2.pdf",
    version: "v2",
    date: "2 November 2026",
    title: "A Chinese-Shaped Tree with Indian Labels",
    subtitle: <>The Origins of the Tibetan <span className="rm">sa bcad</span> Reconsidered with Corpus Evidence</>,
    byline: [{ name: "Prasenā", role: "probe" }, { name: "Gregory Forgues", role: "principal investigator" }],
    description: "In 1989 Steinkellner proposed a Chinese origin for the Tibetan sa bcad, the numbered outline of a commentary. This report tests that proposal against the Chinese and Sanskrit originals and against counts of division formulas. Its inference is that the form is Chinese and reached Tibetan by 824 and that the later practice is a Tibetan synthesis. One signal has been followed up by a person and is confirmed: the Derge print of D4017 names the act of division sa bcad pa at folio 280a. This settles what the print reads but does not date the word.",
    signals: 47,
    followedUp: 1,
    pages: 42,
  },
  {
    number: 2,
    pdf: "df-fr02-usnisavijaya-v2.pdf",
    version: "v2",
    date: "3 November 2026",
    title: "One Dhāraṇī, Three Canons",
    subtitle: "The Uṣṇīṣavijayā Texts in the Tibetan, Chinese, and Pali Corpora",
    byline: [{ name: "Prasenā", role: "probe" }, { name: "Gregory Forgues", role: "principal investigator" }],
    description: "By the title of its Tibetan sūtra, the Uṣṇīṣavijayā dhāraṇī is the dhāraṇī that purifies all bad destinies. Texts of the dhāraṇī stand in the Tibetan and Chinese canons. The Pali canon, as far as it was searched, has no text of it. This report follows one question through the three canons: what the people who used the text took to be its right words. No Urtext was found. None of the users of the text whose words on the point were read accepted that the dhāraṇī had no right form.",
    signals: 3_527,
    followedUp: 0,
    pages: 633,
  },
  {
    number: 3,
    pdf: "2026-df-fr03-dzogchen-and-neighbours-v3.pdf",
    version: "v3",
    date: "24 October 2026",
    title: "The Great Perfection and Its Neighbours",
    subtitle: "Chan, Śaiva Texts, the Great Seal and the Old Tantras",
    byline: [{ name: "Prasenā", role: "probe" }, { name: "Gregory Forgues", role: "principal investigator" }],
    description: "The Great Perfection (rDzogs chen) has been compared with Chinese Chan, the non-dual Śaiva traditions of India, the Great Seal (Mahāmudrā), and the rNying ma tantras of Mahāyoga and Anuyoga. This report puts the four comparisons on one footing and asks of each whether the likeness is incidental, a matter of descent, or something between the two. The texts point to five kinds of relation, not equally strong. Two of the thirty-eight Mind Series tantras are read here as recasting Tibetan Chan material in verse. The report fixes no date for any borrowing.",
    signals: 596,
    followedUp: 0,
    pages: 56,
  },
  {
    number: 4,
    pdf: "2026-df-fr04-dzogchen-traditions-and-early-authors-v1.pdf",
    version: "v1",
    date: "22 October 2026",
    title: "Where the Great Perfection Traditions Meet, and Where the Early Authors Stand",
    byline: [{ name: "Prasenā", role: "probe" }, { name: "Gregory Forgues", role: "principal investigator" }],
    description: "The Great Perfection is read here as the series and cycles in which it came down, from the Mind Series to the Seventeen Tantras and the Heart Essence, with their Bon counterparts. The report asks how these traditions sit beside one another, in what order their language appears in writing that can be dated, and what part the early Tibetan authors played. No early author tested stands before or among a tradition's first dated witnesses. The probe could not settle which text borrowed from which.",
    signals: 749,
    followedUp: 0,
    pages: 75,
  },
  {
    number: 5,
    pdf: "2026-df-fr05-great-perfection-formation-v1.1.pdf",
    version: "v1.1",
    date: "25 October 2026",
    title: "What Was There Before",
    subtitle: "How the Great Perfection Traditions Took Shape",
    byline: [{ name: "Prasenā", role: "probe" }, { name: "Gregory Forgues", role: "principal investigator" }],
    description: "This report asks whether the special words, images, verses, and texts of the Great Perfection traditions were already in use in other writings when each tradition first appears, or whether each arrived as a block. Seven cycles were tested. Before 1150 the dated record holds only two Buddhist texts, so it cannot show the order in which this language arose. In the report's reading, a tradition can be sudden in its set phrases and its name and still share its words with writings already in use.",
    signals: 730,
    followedUp: 0,
    pages: 87,
  },
  {
    number: 6,
    pdf: "2026-df-fr06-great-perfection-network-v1.1.pdf",
    version: "v1.1",
    date: "25 October 2026",
    title: "Texts Ahead of Their Lines",
    subtitle: "The Early Network of the Great Perfection, Buddhist and Bon, 850–1400",
    byline: [{ name: "Prasenā", role: "probe" }, { name: "Gregory Forgues", role: "principal investigator" }],
    description: "Were there people, dated before a tradition's first witness, through whom its components could have reached it? This report asks that question of a network of 975 persons, Buddhist and Bon. Before 1200 the record of people is thin where the tests need it, so no specific route could be shown. In the record, the line of the Bi ma snying thig first passes its material to someone outside it in 1334, when Kumārarāja gives it to Klong chen pa. That is 121 to 165 years after the first witnesses of the Seventeen Tantras and the early Seminal Heart.",
    signals: 298,
    followedUp: 0,
    pages: 54,
  },
  {
    number: 7,
    pdf: "2026-df-fr07-great-perfection-great-seal-idiom-v1.pdf",
    version: "v1",
    date: "26 October 2026",
    title: "Words That Free Themselves",
    subtitle: "The Idiom the Great Perfection Shares with the Great Seal",
    byline: [{ name: "Prasenā", role: "probe" }, { name: "Gregory Forgues", role: "principal investigator" }],
    description: <>This report asks where Tibetan meditation language about thoughts freeing themselves (<i>rang grol</i>) comes from, where it first survives, and which way it traveled between the Great Seal and the Great Perfection. Its probable answer is Tibetan wording drawing on Indic ideas, with the comparison at Saraha's verses 59 and 99 still provisional. The earliest held manuscript attestation comes from Tibetan Chan writing placed in the ninth to tenth centuries. No single direction is shown for the idiom.</>,
    signals: 806,
    followedUp: 0,
    pages: 87,
  },
  {
    number: 8,
    pdf: "2026-df-fr08-great-perfection-new-findings-v1.pdf",
    version: "v1",
    date: "25 October 2026",
    title: "Exploring the History of the Great Perfection Traditions",
    subtitle: "New Findings",
    byline: [{ name: "Prasenā", role: "probe" }, { name: "Gregory Forgues", role: "principal investigator" }],
    description: "Four field reports on the Great Perfection traditions left places they could not reach, such as passages nobody opened and texts held only as images. This report gathers thirty leads, reads the passages it reaches, and searches the scholarship for what it already says. In its reading, twelve leads change the record of a text. Of thirteen Bon instruction texts assigned 1169 by their place in a volume, four say that g.Yor po Me dpal set down the work or parts of it. Other leads come to nothing, and the report says so.",
    signals: 365,
    followedUp: 0,
    pages: 41,
  },
]
