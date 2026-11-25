/*
 * The open-source tools listed on /tools, grouped by what they do. Each one
 * links to its repository; `demo` is a page where it can be tried without
 * installing anything.
 */

export const GITHUB_ORG = "https://github.com/buda-base/"

export type Tool = {
  name: string
  /** One line, under the name. */
  tagline: string
  description: string
  /** The repository. */
  repo: string
  demo?: { label: string; href: string }
  /** Language · licence, as shown in the card's foot. */
  meta: string
}

export type ToolGroup = {
  id: string
  eyebrow: string
  title: string
  intro: string
  tools: Tool[]
}

export const TOOL_GROUPS: ToolGroup[] = [
  {
    id: "search",
    eyebrow: "Search",
    title: "A search engine that reads Tibetan",
    intro:
      "The search behind BUDA, released as components anyone can plug into their own index.",
    tools: [
      {
        name: "lucene-bo",
        tagline: "Tibetan analyzers for Lucene",
        description:
          "A set of Lucene analyzers, tokenizers and filters for Tibetan. It cuts text into syllables (falling back to stacks for Sanskrit), normalizes Unicode, strips affixed particles, converts EWTS, DTS and ALA-LC transliteration to Unicode, and supports phonetic search, so that a query typed in Latin script can still find Tibetan text.",
        repo: "https://github.com/buda-base/lucene-bo/",
        meta: "Java · Apache-2.0",
      },
      {
        name: "analysis-tibetan",
        tagline: "Tibetan search for OpenSearch and Elasticsearch",
        description:
          "Packages the features of lucene-bo as a plugin for OpenSearch and Elasticsearch: install it, and the tokenizer, filters and character normalization become available in any index, along with an optional list of Tibetan synonyms.",
        repo: "https://github.com/buda-base/analysis-tibetan/",
        meta: "Java · Apache-2.0",
      },
    ],
  },
  {
    id: "language",
    eyebrow: "Language",
    title: "Working with Tibetan script",
    intro:
      "Small, focused libraries for everyday problems that general-purpose software gets wrong with Tibetan.",
    tools: [
      {
        name: "bophono",
        tagline: "From Tibetan Unicode to phonetics",
        description:
          "Converts Tibetan words into IPA and into readable phonetics, following several systems: the one described in Nicolas Tournadre's Manual of Standard Tibetan, Colloquial Amdo, and a lenient notation used for search. It focuses on literary pronunciation, the way a chant master would read a traditional text, and can also transliterate Sanskrit written in Tibetan script into IAST.",
        repo: "https://github.com/buda-base/bophono",
        meta: "Python · MIT",
      },
      {
        name: "jsewts",
        tagline: "EWTS ↔ Unicode conversion in JavaScript",
        description:
          "Converts between Tibetan Unicode and the Extended Wylie (EWTS) transliteration, in both directions, and reads ACIP transliteration too. A port of BDRC's Java converter, with a web page where text can be converted directly in the browser.",
        repo: "https://github.com/buda-base/jsewts",
        demo: { label: "Convert online", href: "https://buda-base.github.io/jsewts/" },
        meta: "JavaScript · Apache-2.0",
      },
      {
        name: "tibetan-sort-js",
        tagline: "Sorting Tibetan in alphabetical order",
        description:
          "Browsers sort Tibetan strings incorrectly, and no JavaScript collator handled it properly. This library compares Tibetan Unicode strings, or their EWTS transliteration, in the order of the Tibetan alphabet, by root letter rather than by code point, and is fast enough to sort long lists.",
        repo: "https://github.com/buda-base/tibetan-sort-js/",
        demo: { label: "Try it", href: "https://buda-base.github.io/tibetan-sort-js/" },
        meta: "JavaScript · MIT",
      },
      {
        name: "Contributions to botok",
        tagline: "Unicode normalization for the Tibetan tokenizer",
        description:
          "The same text can be encoded in Tibetan Unicode in many different ways that look identical on screen, which breaks search and comparison. BDRC contributed to botok, the open-source Tibetan word tokenizer, including a normalization that brings these variants to a single form. The blog post explains the problem and the rules adopted.",
        repo: "https://github.com/WeBuddhist/Botok",
        demo: {
          label: "Read the blog post",
          href: "https://buda-base.github.io/blog/posts/tibetan-unicode-normalization/",
        },
        meta: "Python · Apache-2.0",
      },
    ],
  },
  {
    id: "texts",
    eyebrow: "Texts and OCR",
    title: "Better e-texts",
    intro: "Tools for producing reliable digital text from many imperfect sources.",
    tools: [
      {
        name: "pydurma",
        tagline: "Fast collation of multiple versions of a text",
        description:
          "Builds a clean e-text of a work from several flawed sources: OCR outputs, hand-typed inputs, different editions. It aligns the versions and, at each position, keeps the reading most of them agree on, since their errors seldom fall in the same place. It needs no spell checker, which Tibetan still lacks, and was tested on Tibetan, though it can work with other languages.",
        repo: "https://github.com/buda-base/pydurma",
        meta: "Python · MIT",
      },
      {
        name: "synthetic-ocr-benchmark-tools",
        tagline: "Synthetic Tibetan pages for training and testing OCR",
        description:
          "Generates large sets of synthetic Tibetan pages, with their exact transcription, from a text corpus and a catalogue of fonts. The pages vary in font, layout, paper background and image quality, so as to resemble real pecha scans, providing data on which OCR models can be measured and trained.",
        repo: "https://github.com/buda-base/synthetic-ocr-benchmark-tools",
        meta: "Python · MIT",
      },
    ],
  },
  {
    id: "fonts",
    eyebrow: "Fonts",
    title: "Tibetan typefaces",
    intro: "Freely available fonts, gathered in one place.",
    tools: [
      {
        name: "tibetan-fonts",
        tagline: "A public collection of open-access Tibetan fonts",
        description:
          "Gathers open-access Tibetan fonts from foundries, designers and institutions, with a catalogue of each one. A preview page shows them side by side, so a font can be compared and chosen before it is downloaded.",
        repo: "https://github.com/buda-base/tibetan-fonts",
        demo: { label: "Preview the fonts", href: "https://buda-base.github.io/tibetan-fonts/" },
        meta: "Fonts under their own licences",
      },
    ],
  },
]
