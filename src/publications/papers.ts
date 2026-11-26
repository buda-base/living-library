/*
 * Élie Roux's papers, from his Google Scholar profile
 * (https://scholar.google.com/citations?user=pVQXa3cAAAAJ), minus the luamplib
 * package documentation. Venue, volume and pages are checked against Crossref
 * (DOIs) and, for the Revue d'Études Tibétaines article, the issue itself:
 * Scholar lists it as "49", which is its first page, in issue 63.
 *
 * Newest first. `href` is the open version where there is one (all four are
 * open access). `abstract` is each paper's own, verbatim; the Revue d'Études
 * Tibétaines article has none, and its opening paragraph, which plays that part,
 * is used instead. `cover` is its first page at 520px, in public/assets/papers/
 * (for Himalayan Linguistics the second PDF page: the first is eScholarship's
 * cover sheet).
 */

export type Paper = {
  kind: "Journal article" | "Conference paper"
  year: number
  /** Month as the venue dates it, when it does. */
  date?: string
  title: string
  authors: string[]
  venue: string
  /** Volume, issue, pages, as the venue numbers them. */
  details?: string
  href: string
  doi?: string
  abstract: string
  cover: string
  pages: number
}

export const PAPERS: Paper[] = [
  {
    kind: "Journal article",
    year: 2022,
    date: "April 2022",
    title: "A Brief History of the Tibetan Alphabetical Order",
    authors: ["Élie Roux"],
    venue: "Revue d'Études Tibétaines",
    details: "no. 63, pp. 49–61",
    // The Internet Archive's copy: the journal's host (Digital Himalaya,
    // himalaya.socanth.cam.ac.uk) is IPv6-only and unreachable over IPv4.
    href: "https://web.archive.org/web/20240427101912/https://himalaya.socanth.cam.ac.uk/collections/journals/ret/pdf/ret_63_02.pdf",
    abstract:
      "Since the modern Tibetan alphabetical order is the only one encountered in the dictionaries in use today, it can be tempting to consider it to be an original feature of the Tibetan language. In this article, I test that idea by exploring the different structures of Tibetan lexicons, from the imperial period to today’s computers. As it turns out, throughout history there have in fact been various types of lexicographical organization, with the alphabetical order starting to be used only in the 15th century. The initial variety of alphabetical orders then settle into the order we use today, which became prevalent in the 20th century.",
    cover: "/assets/papers/2022-ret-alphabetical-order.jpg",
    pages: 13,
  },
  {
    kind: "Journal article",
    year: 2021,
    date: "March 2021",
    title:
      "Optimisation of the Largest Annotated Tibetan Corpus Combining Rule-based, Memory-based, and Deep-learning Methods",
    authors: ["Marieke Meelen", "Élie Roux", "Nathan Hill"],
    venue: "ACM Transactions on Asian and Low-Resource Language Information Processing",
    details: "vol. 20, no. 1, article 7",
    href: "https://doi.org/10.1145/3409488",
    doi: "10.1145/3409488",
    abstract:
      "This article presents a pipeline that converts collections of Tibetan documents in plain text or XML into a fully segmented and POS-tagged corpus. We apply the pipeline to the large extent collection of the Buddhist Digital Resource Center. The semi-supervised methods presented here not only result in a new and improved version of the largest annotated Tibetan corpus to date, the integration of rule-based, memory-based, and neural-network methods also serves as a good example of how to overcome challenges of under-researched languages. The end-to-end accuracy of our entire automatic pipeline of 91.99% is high enough to make the resulting corpus a useful resource for both linguists and scholars of Tibetan studies.",
    cover: "/assets/papers/2021-tallip-tibetan-corpus.jpg",
    pages: 11,
  },
  {
    kind: "Conference paper",
    year: 2020,
    title: "Meta-dating the PArsed Corpus of Tibetan (PACTib)",
    authors: ["Marieke Meelen", "Élie Roux"],
    venue: "Proceedings of the 19th International Workshop on Treebanks and Linguistic Theories",
    details: "pp. 31–42",
    href: "https://doi.org/10.18653/v1/2020.tlt-1.3",
    doi: "10.18653/v1/2020.tlt-1.3",
    abstract:
      "This paper presents PACTib, the PArsed Corpus of Tibetan. This new resource is unique in bringing together a large number of Tibetan texts (>5000) from the 11th century until the present day. The texts in this diachronic corpus are provided with metadata containing information on dates and patron-/authorship and linguistic annotation in the form of tokenisation, sentence segmentation, part-of-speech tags and syntactic phrase structure. With over 166 million tokens across 11 centuries and a variety of genres, PACTib will open up a wide range of research opportunities for historical and comparative linguistics and scholars in Tibetan Studies, which we illustrate with two short case studies.",
    cover: "/assets/papers/2020-tlt-pactib.jpg",
    pages: 12,
  },
  {
    kind: "Journal article",
    year: 2018,
    title: "Algorithmic Description of the Decomposition and Checking of a Classical Tibetan Syllable",
    authors: ["Élie Roux", "Hélios Drupchen Hildt"],
    venue: "Himalayan Linguistics",
    details: "vol. 17, no. 1, pp. 50–66",
    href: "https://doi.org/10.5070/h917135529",
    doi: "10.5070/h917135529",
    abstract:
      "This document presents our research on the correct formation of a Classical Tibetan syllable. It was triggered by attempts at defining the boundaries of well-formed syllables in Classical Tibetan for spell checking purposes. Formalizing the formation of the syllable led us to inspect the small differences among grammar books, both in Western and Tibetan language. We then checked these differences against the Tibetan dictionaries we consider reliable, and also against the Kangyur. Our inquiry finally led us to study the way to decompose a syllable, discussing the ambiguous cases, as well as the formation of the Dzongkha syllable.",
    cover: "/assets/papers/2018-hl-tibetan-syllable.jpg",
    pages: 17,
  },
]
