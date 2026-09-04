/*
 * WordPress thumbnails for the bdrc.io cards in the end blocks ("Further
 * reading", "The full user guide", "About BUDA", "More about Gene Smith").
 *
 * Each value is the post's own `og:image` — the WordPress featured image —
 * harvested once from www.bdrc.io rather than guessed. The handful of pages
 * whose og:image is missing or is a bare icon fall back to the first real image
 * in the page body, or to the picture the "BUDA Hub Welcome" design had already
 * chosen (noted per entry).
 *
 * `contain: true` marks the few that are logos or emblems rather than
 * photographs: cropping them to 16:9 mangles them, so they are letterboxed on
 * white instead.
 *
 * Alt text is empty by default: the thumbnail sits inside a link whose visible
 * text is already the article title, so a description would be announced twice.
 * The four entries the design supplied keep the alt it wrote.
 *
 * To refresh an entry:
 *   curl -sL <url> | grep -o '<meta property="og:image" content="[^"]*"'
 */

const WP = "https://www.bdrc.io/wp-content/uploads/"

export type Thumb = {
  src: string
  alt?: string
  contain?: boolean
  /** object-position, when the 16:9 crop would cut the subject badly. */
  position?: string
  /** Draw `src` as a tinted mask centred on a plate, for cards that open a
   *  record rather than an article and so have no picture of their own. */
  icon?: boolean
}

const THUMBS: Record<string, Thumb> = {
  // ---- blog posts -------------------------------------------------------
  // The two 2014 posts carry no image but the old TBRC logo on grey, which
  // reads as a broken thumbnail. They fall back to the same house graphic
  // WordPress itself serves for image-less pages.
  "https://www.bdrc.io/blog/2014/03/12/the-nyingma-kama-collections": {
    src: `${WP}2024/08/bdrc25_social_04_1080x1080-FINAL.jpg`,
    position: "center top", // square source: a centred crop bisects the wordmark
  },
  "https://www.bdrc.io/blog/2014/08/28/tibetan-tulku-lines-and-networks": {
    src: `${WP}2024/08/bdrc25_social_04_1080x1080-FINAL.jpg`,
    position: "center top",
  },
  "https://www.bdrc.io/blog/2014/10/17/remembering-dezhung-rinpoche-and-gene-smith": {
    src: `${WP}2014/10/Remembering-Dezhung-Rinpoche-and-Gene-Smith.jpg`,
  },
  "https://www.bdrc.io/blog/2015/02/20/diving-into-the-backlog-bringing-wisdom-to-light": {
    src: `${WP}2020/02/A-discovery-from-the-pages-of-The-History-of-the-84-Mahasiddhas.jpg`,
  },
  "https://www.bdrc.io/blog/2015/03/06/the-library-of-congress-rockhill-kangyur-release": {
    src: `${WP}2020/02/Pages-from-the-Degge-Kangyur.jpg`,
  },
  "https://www.bdrc.io/blog/2015/04/23/the-hunt-for-the-ragya-kangyur": {
    src: `${WP}2020/02/Ragya-Monastery-text.jpg`,
  },
  "https://www.bdrc.io/blog/2015/11/18/the-digital-woodblock-reprinting-the-ragya-kanjur-from-tbrc-scans":
    { src: `${WP}2020/02/Ragya-Kanjur-Archival-Scan.jpg` },
  "https://www.bdrc.io/blog/2017/04/26/announcing-the-sanskrit-and-chinese-buddhist-library-network": {
    src: `${WP}2020/01/Sanskrit-and-Chinese-Buddhist-Library-Network-.png`,
  },
  "https://www.bdrc.io/blog/2017/11/17/meet-bdrcs-new-mobile-app-and-online-library-for-china": {
    src: `${WP}2020/02/BDRC-Library-App.png`,
  },
  "https://www.bdrc.io/blog/2018/02/12/the-gilt-manuscripts-of-the-fragile-palm-leaves-collection": {
    src: `${WP}2020/02/Folios-from-a-Kammavaca-manuscript.jpg`,
  },
  "https://www.bdrc.io/blog/2018/04/05/the-nepalese-buddhist-sanskrit-manuscript-scanning-initiative":
    {
      src: `${WP}2018/04/Sample-image-of-a-manuscript-folio-for-the-Nepalese-Scanning-Initiative-BDRC.jpg`,
    },
  "https://www.bdrc.io/blog/2018/06/28/bdrc-in-thailand-2": {
    src: `${WP}2018/06/Budhist-Digital-Resource-Center-tests-new-digitization-equipment.jpg`,
  },
  "https://www.bdrc.io/blog/2018/08/13/dispatch-from-the-field-nepal": {
    src: `${WP}2020/02/Travis-DeTour-BDRCs-Digital-Archive-Engineer-with-Nagarjuna-Institute-of-Buddhist-Studies-in-Kathmandu.jpg`,
  },
  "https://www.bdrc.io/blog/2018/09/11/digitizing-the-national-library-of-mongolia": {
    src: `${WP}2020/02/BDRCs-Head-Librarian-Karma-Gongde-reviewing-texts-at-the-National-Library-of-Mongolia.jpg`,
  },
  "https://www.bdrc.io/blog/2019/05/10/rare-bon-texts-from-the-bdrc-archive": {
    src: `${WP}2020/02/BDRC-s-founder-E-Gene-Smith-at-Menri-Monastery.jpg`,
  },
  "https://www.bdrc.io/blog/2019/05/17/the-nyingma-tradition": {
    src: `${WP}2019/05/Gene-Smith-with-Dilgo-Khyentse-et-al-scaled.jpg`,
  },
  "https://www.bdrc.io/blog/2019/05/25/the-kagyu-tradition": {
    src: `${WP}2020/01/Notebooks-about-Kagyu-history-and-literature-1.jpg`,
  },
  "https://www.bdrc.io/blog/2020/02/28/tibetan-medical-astrological-literature": {
    src: `${WP}2020/02/Buddhist-Digital-Ressource-Center-Image-58-from-bod-lugs-gso-rig-rtsa-che-i-dpe-rnying-kun-btus.png`,
  },
  "https://www.bdrc.io/blog/2020/09/30/treasures-from-cambodia": {
    src: `${WP}2020/09/Screen-Shot-2020-09-29-at-10.30.40-AM.png`,
  },
  "https://www.bdrc.io/blog/2020/12/17/tibetan-treasures-from-the-national-library-of-mongolia": {
    src: `${WP}2020/12/4-station-scanning-2019-scaled.jpg`,
  },
  "https://www.bdrc.io/blog/2020/12/21/dan-martins-tibetan-histories": {
    src: `${WP}2020/12/serindia-publications-tibetan-histories-a-bibliogr-1.jpg`,
  },
  "https://www.bdrc.io/blog/2021/03/19/indian-partners-and-their-collections": {
    src: `${WP}2021/03/Screen-Shot-2021-03-05-at-3.07.12-PM.png`,
  },
  "https://www.bdrc.io/blog/2021/06/28/lotsawa-the-eyes-of-the-world": {
    src: `${WP}2021/06/Thomni-sambhota-thangka-72-for-web-1.jpg`,
  },
  "https://www.bdrc.io/blog/2021/09/21/seeking-buddhist-manuscripts-in-the-himalayas-the-tibetan-manuscripts-project-of-vienna":
    { src: `${WP}2021/09/10-2-1-scaled.jpg` },
  "https://www.bdrc.io/blog/2021/10/07/tips-tricks-for-your-buda-search": {
    src: `${WP}2021/10/Screen-Shot-2021-09-29-at-12.33.05-PM.png`,
  },
  "https://www.bdrc.io/blog/2021/12/23/dharma-jewels-online-the-bdrc-collections": {
    src: `${WP}2021/12/Screen-Shot-2021-12-22-at-6.23.13-PM-2.png`,
  },
  "https://www.bdrc.io/blog/2022/01/21/the-authors-and-translators-identification-initiative": {
    src: `${WP}2022/01/ATII_tibet_emblem_HD.jpg`,
    contain: true, // project emblem, not a photograph
  },
  "https://www.bdrc.io/blog/2022/03/29/what-the-buddhist-digital-archives-offers-scholars-a-case-study-in-pali-literature":
    {
      src: `${WP}2022/03/1024px-100_King_of_Burma_Inviting_the_Ramanna_Monks_to_get_Ordination_in_Sri_Lanka_20449159561.jpg`,
    },
  "https://www.bdrc.io/blog/2022/05/25/discovering-inner-asian-monasteries": {
    src: `${WP}2022/05/image2.jpg`,
  },
  "https://www.bdrc.io/blog/2022/08/30/the-collected-works-of-bokepa-the-lost-writings-of-one-of-tibets-greatest-scholars-of-poetry-and-medicine":
    { src: `${WP}2022/08/Screen-Shot-2022-08-30-at-3.12.19-PM-1024x395.png` },
  "https://www.bdrc.io/blog/2022/12/01/womens-works-in-the-bdrc-archive": {
    src: `${WP}2022/12/unnamed-7.jpg`,
  },
  "https://www.bdrc.io/blog/2023/01/24/karma-pakshi-the-founder-of-the-karmapa-lineage": {
    src: `${WP}2023/01/Screen-Shot-2023-01-06-at-3.28.08-PM-jpg.webp`,
  },
  "https://www.bdrc.io/blog/2023/03/28/white-lotus-the-tibetan-biography-of-gene-smith": {
    src: `${WP}2023/03/Screen-Shot-2023-03-28-at-4.00.14-PM-jpg.webp`,
  },
  "https://www.bdrc.io/blog/2023/05/09/how-are-we-using-artificial-intelligence-at-bdrc": {
    src: `${WP}2023/05/Screen-Shot-2023-05-04-at-3.02.18-PM-jpg.webp`,
  },
  "https://www.bdrc.io/blog/2023/08/31/the-tibetan-books-of-living-and-traveling": {
    src: `${WP}2023/08/1599px-KailashKoraTibetans-jpg.webp`,
  },
  "https://www.bdrc.io/blog/2023/12/15/remembering-bdrc-founder-gene-smith": {
    src: `${WP}2023/12/Screenshot-2023-12-15-at-1.06.06-PM-1024x678.png`,
  },
  "https://www.bdrc.io/blog/2024/01/10/matho-fragments": {
    src: `${WP}2024/01/Screenshot-2024-01-04-at-9.56.28-AM-1024x429.png`,
  },
  "https://www.bdrc.io/blog/2024/03/21/featuring-women-writers-and-female-figures-in-the-bdrc-archive-copy":
    { src: `${WP}2024/03/tsering-wangmo-dhompa-776x1024-copy-jpeg.webp` },
  "https://www.bdrc.io/blog/2024/07/30/discovery-to-digitization-amplifying-religious-text-publication-in-tibet":
    { src: `${WP}2024/07/dBal-khyung-bka-1-scaled.jpg` },
  "https://www.bdrc.io/blog/2024/08/28/transforming-tibetan-text-digitization-bdrcs-groundbreaking-ocr-project":
    { src: `${WP}2024/08/0-IOLTibJ331-Recto-4-0_lines_v2.jpg` },
  "https://www.bdrc.io/blog/2025/03/14/bdrc-announces-the-release-of-ocr-app-for-tibetan": {
    src: `${WP}2025/03/OCR-App-photo.png`,
  },
  "https://www.bdrc.io/blog/2025/03/14/its-a-miracle-the-derge-printing-house-and-a-temple-in-california-connected-through-twin-preservation-projects":
    { src: `${WP}2025/03/IMG_3419-scaled.jpg` },
  "https://www.bdrc.io/blog/2025/04/18/solving-the-mystery-of-the-ablaikit-kangyur-fragment": {
    src: `${WP}2025/04/01cdf147-ddae-442b-b60b-c6205b288daa_1600x803.webp`,
  },
  "https://www.bdrc.io/blog/2025/05/09/bdrc-to-digitize-invaluable-tibetan-texts-from-gene-smiths-personal-collection":
    { src: `${WP}2025/04/GENE-SMITH-MATTHIEU-RICARD.jpg` },
  "https://www.bdrc.io/blog/2025/06/18/a-close-up-view-of-a-tibetan-typewriter": {
    src: `${WP}2025/06/20250205_151159.jpg`,
  },
  "https://www.bdrc.io/blog/2026/02/05/returning-the-trust": {
    src: `${WP}2026/02/IMG_2521_JG-scaled.jpg`,
  },

  // ---- partner pages ----------------------------------------------------
  "https://www.bdrc.io/member/fragile-palm-leaves-foundation": {
    src: `${WP}2020/02/Fragile-Palm-Leaves-Foundation.jpg`,
  },
  "https://www.bdrc.io/member/the-khmer-buddhist-temple-foundation": {
    src: `${WP}2020/01/AKBF-200x200-1.png`,
    contain: true, // foundation logo
  },

  // ---- site pages (no featured image; picked from the page body) --------
  "https://www.bdrc.io/programs": {
    src: `${WP}2018/06/FPL-scanning-technician-capturing-images-of-a-palm-leaf-manuscript.jpg`,
  },
  "https://www.bdrc.io/people/e-gene-smith": {
    src: `${WP}2020/01/E-Gene-Smith-TBRC-Founder.jpg`,
  },
  "https://www.bdrc.io/buda-user-guide/common-searches": {
    src: `${WP}2021/08/Screen-Shot-2021-08-09-at-9.20.47-AM.png`,
  },
  "https://www.bdrc.io/buda-user-guide/search-filters": {
    src: `${WP}2020/08/image23.png`,
  },
  "https://www.bdrc.io/buda-user-guide/search-by-work-version": {
    src: `${WP}2020/08/image4.png`,
  },
  "https://www.bdrc.io/buda-user-guide/sorting-search-results": {
    src: `${WP}2020/08/image6-1.png`,
  },
  "https://www.bdrc.io/buda-user-guide/image-and-etext-viewer": {
    src: `${WP}2021/08/image-viewer-4-1024x498.png`,
  },

  // ---- the four the design chose itself ---------------------------------
  "https://www.bdrc.io/buda-archive": {
    src: `${WP}2020/08/image13.png`,
    alt: "The BUDA IIIF reading interface",
  },
  "https://www.bdrc.io/buda-user-guide/frequently-asked-questions": {
    src: `${WP}2024/08/23_Karma-Gongde-digitizing-texts-at-Namdroling.jpg`,
    alt: "Digitizing texts at Namdroling",
  },
  "https://www.bdrc.io/access-policies": {
    // its og:image is a bare access icon, so the design's picture wins
    src: `${WP}2024/08/12_Digitizing-Fragile-Palm-Leaves-texts-from-Burma-scaled.jpg`,
    alt: "Digitizing palm-leaf manuscripts in Burma",
  },
  "https://www.bdrc.io/about-us": {
    src: `${WP}2024/08/13_BDRC-staff-at-IATS-2022-scaled.jpg`,
    alt: "BDRC staff at IATS 2022",
  },
}

/** The WordPress thumbnail for a bdrc.io destination, if we harvested one. */
export function bdrcThumb(href: string): Thumb | undefined {
  return THUMBS[href.replace(/\/+$/, "")]
}
