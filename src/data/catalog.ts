export type ProductGroup = 'Books' | 'DVDs' | 'Courses' | 'Digital' | 'CDs';

export interface Product {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  group: ProductGroup;
  price: number;
  orig: number;
  img: string;
  bg: string;
  spine: string;
  end: string;
  tilt: number;
  note: string;
  formats: string[];
  includes: string[];
  featuredInHero?: boolean;
  hasBookCode?: boolean;
}

export interface CertificationCourse {
  id: string;
  productId: string;
  anchor: string;
  kicker: string;
  title: string;
  subtitle: string;
  description: string;
  priceMin: number;
  priceMax: number;
  origMin: number;
  origMax: number;
  img: string;
  attunements: string[];
  curriculum: string[];
  priorCreditNote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'Courses' | 'Formats' | 'Shipping & Offers' | 'Sessions';
}

export const SITE_IMAGES = {
  reikiCertificationStudy:
    'https://lh3.googleusercontent.com/aida/ALJJyrAVXxMolse-Fr48_eT0wmW78CObKSXUdB1K3_77VNPsQNR0OXeIn8aLOwhxDY70n73hUu8eglVAPUxsAFSzwj7Jb9n-wlQcfE79PvBsHvJVjrrLstz_PV3iYbjYMioKGNkBD-hsFwmVOgnCa8cDZvnGhYqL_VukeyOOF9-yxXLwZBU51FOy3faQl9ADgMw_0oICGoQ4DPySPZQ0PqQWceCLFBTK6-CVVdMEOXG1PpiJ6lqGxjfwtOwqf2u2vwKqpm5mqhZL',
  stevePortrait:
    'https://lh3.googleusercontent.com/aida/ALJJyrDdY-dPT4SEKyWwSyUvRMvccq5YlOlkv3TJfvpN4FtORagiDa3fPEw43PXhO1Gyhv8IPlCZBZHXvYqo1wswWeAk-bsasN0L6hQmRpY1dZMOjn7gDAWgzFjB-vVKWFpJteTel0rSmB6iNbcphHNhM9dfFxI706oge7ETo0-W699Du_cnqP9kQWGC9SNyAKVVhFDBUWgSjJ_dS3iNBC7dtJYndFLaY0xnmdj6jDj-jDcrFDkEgnx1itTyg-UiXIjRdFY',
  healingSession:
    'https://lh3.googleusercontent.com/aida/ALJJyrBai-wunEHrJFFg0SeEDsIVbQSXmdLDrhEhj56ypgkj2OsQ-DMvdO9itqGByJgYGKMebURpA6Ajn3fZekWkKhnyuRjEXAMRi1OJYm4VILTtNaIscUVi8LZ0j2ayFTBT7G3FjZ2sL7ntkmWG_JDPNjoAagEwHwm-7dbvJDD_AMQ6OFiajBxoP6C7ci-rcSEak5U2qqWk-T_pgJF7PcnAIHAl43DoJ9X22RGn21MkXBFgZMNe0AGvBA6WZb4RZ0pu-Q',
  psychicSanctuary:
    'https://lh3.googleusercontent.com/aida/ALJJyrAhaEPQhayp07VlLXtLIc-xfE38axpCjLYwjYEoWrcssNNfpG6RX4R0KrQPkLruUfOl411aA2q7VADUiJG3a66z4BlLZJHidVkN3W4AF13indmm0suGn4V5br8pzGsdTJ5wn8mBnOuMi5-YrJQrLl5Ady8Dz3jlFw9FYD_6LTCH5orn1WER-WGtEWym2-rhkrVpEZCWwRniIv8mw3GBB9ESWqxgFvUYUTxCYuxvkvZFJq1zMq55-A--3y5yVNJ5kMpiAcHC',
};

export const PRODUCTS: Product[] = [
  {
    id: '21st-century-reiki',
    title: '21st Century Reiki',
    subtitle: 'Updated Methods, Teachings, Attunements',
    category: 'Books',
    group: 'Books',
    price: 16.72,
    orig: 24.95,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrA07hSAVpODbmMUBXVRg9hWP-d2ICbeTiVIBGCFPKNpwMs6gyFdbHSeNM8Myw5A_zyB_Cif5zEHGyIJvvdBz_pOsKuRr2wRCqp5VFTtSP14B3dslfrVfWzDCQHJWkKjbIMFnHS81TnWYc35fFdcBcxjYNLWV5P_vXzLcSKWsJUhvK_1f5AvHXKSIo2uRvvt7eZHTmd9Y7-skQ00vs0r2mSXRoJbQw1bENmBUsfn5GFWw7I1aVN7Rvs1HLOs',
    bg: '#F7F3EB',
    spine: '#C5A36B',
    end: '#243D35',
    tilt: -14,
    note: "Steve Murray's bestselling guide to updated 21st Century Reiki methods, teachings, and attunements—includes book code for 3 free downloadable files.",
    formats: ['Physical Edition', 'Streaming / Digital'],
    includes: [
      'Complete 21st Century Reiki hand positions & lineage updates',
      '1st, 2nd & Master Reiki guidance and self-healing protocols',
      'Inside cover book code unlocking 3 Free Downloadable Files',
    ],
    featuredInHero: true,
    hasBookCode: true,
  },
  {
    id: 'become-reiki-master',
    title: 'Become a 21st Century Reiki Master',
    subtitle: 'Step-by-Step Healing & Attunements',
    category: 'DVDs',
    group: 'DVDs',
    price: 16.72,
    orig: 24.95,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrAtmyNU_JfHVcZ_Bm2wJu5RcRZtqA0Mi0Tr_7cSMrMt7Q_Y44I--ra1-p4RznXcxCAHgIZuNHQkPQC3ywB1WjFExbdiV87YDlrIRyB4oj8iHC5Fb9Kkz8Afw8Fh-pahZ85-eL3ZlaCQMB_OyOUv0nRI_H7_tq9NGr9_CZ1WHA0qpyN-sWPzI0fIiLmK2w2Ro0qQkV42nqfdxkbtY7BFmqvtJErAWaVGh0bJRqnxadFM6sY6nN6blb6HUSzy',
    bg: '#DCD6EC',
    spine: '#9085B8',
    end: '#243D35',
    tilt: 11,
    note: 'Perform 21st Century Reiki for yourself, others, and long distance—plus 1st, 2nd, and Master Attunement instructions.',
    formats: ['Physical Edition', 'Streaming / Digital'],
    includes: [
      'Step-by-step live healing demonstration with Steve Murray',
      'Long-distance Reiki & absentee healing techniques',
      'Guided 1st, 2nd & Master level attunements',
    ],
    featuredInHero: true,
  },
  {
    id: 'reiki-master-attunement',
    title: 'Reiki Master Attunement',
    subtitle: 'Learn and Use the Master Symbol',
    category: 'DVDs',
    group: 'DVDs',
    price: 16.72,
    orig: 24.95,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrBe4AwSdoWkQziYBDsSck2arz2WE5d1z4CWhS7vWZzqtSM20obz8eh7p_c5-UDll8v1IYpzYsknpYkVvcLB8vm6xa-EZoYmSF4Zrrt4-rLzkELQEB64rnM3UQSFrUdhHfaFkwMhqHFdOn4C3_equ1dhi5ZriE-A3Km08bkzOy_bT3Iw7H2FSvW1RBbQ-l2SHypetWA2-4h9JtwFN9eW0XVylkoLsr9-T2rHlwdkXVIdyOG8tCEdtLLIicoc',
    bg: '#202824',
    spine: '#334C43',
    end: '#C5A36B',
    tilt: -8,
    note: 'Receive the Reiki Master Attunement and learn how to use the Reiki Master Symbol in healing and teaching.',
    formats: ['Physical Edition', 'Streaming / Digital'],
    includes: [
      'Direct Reiki Master Attunement ceremony',
      'Drawing, activating, and applying the Master Symbol',
      'Instructions for attuning future students',
    ],
    featuredInHero: true,
  },
  {
    id: 'increase-healing',
    title: 'Increase Your Healing Abilities',
    subtitle: 'A Program for All Healers',
    category: 'Digital',
    group: 'Digital',
    price: 16.72,
    orig: 24.95,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrAEY0wvmHlHJMjfgXSR50ecjikxtXMks3Mf7hbpAzSo9_vvH2D44U00P8LSUd6TiMyeJUl-gmhBb4CF0nQnQh6_-1mGowbIXMBoUkpcQJBgm6AMkqqZlHXNDt3gD1IJHpoVTUyew-3nz-VaJn2LSDxatOoVVA7y9gp7JKLUcVJpppYOqwtieTaZ5ABxRD1Af_F0PW3vRAlnHZczAqloBN0385p-VzPjiZU_spmMHRtli_n_PjM5jWPo1bA_',
    bg: '#8A4F6E',
    spine: '#61324B',
    end: '#F7F3EB',
    tilt: 15,
    note: 'Expand your natural energy flow and healing sensitivity with guided techniques for all Reiki and energy practitioners.',
    formats: ['Streaming / Digital', 'Physical Edition'],
    includes: [
      'Energy channel expansion attunement',
      'Practitioner grounding & energetic protection exercises',
      'Compatible with every healing modality',
    ],
    featuredInHero: true,
  },
  {
    id: 'contact-dead',
    title: 'Learn How to Contact the Dead',
    subtitle: 'Step by Step Mediumship & Attunement',
    category: 'DVDs',
    group: 'DVDs',
    price: 16.72,
    orig: 24.95,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrCjJJ3xNLMwR8JirT_FyYUfEk1rsk2Trl3B0Q7o9v56hB6TF1rju08TOjvqMPPD9g7za56fQiy5HaBz_OnyQrO4K7Adjl6RrKdFj_-_pDotpqZPn2zI59Lwhavh3UzhSBXn_uaZajXvqU3ccrE1q6yCf97RSxU_qO8yWygWIR7xPVQ51RnnB-HTgWryHyT1V75qL2X4QkZ9mEHd71UTqhSWVJDTtyqDcwKYBCSokHD0pcDFexXe-sCkkg8',
    bg: '#5B9BD5',
    spine: '#3874AA',
    end: '#F7F3EB',
    tilt: -12,
    note: 'See Steve contact the dead and share beginner-friendly mediumship methods, séance guidance, and a clairvoyance attunement.',
    formats: ['Physical Edition', 'Streaming / Digital'],
    includes: [
      'Unedited live mediumship & spirit contact demonstrations',
      'Beginner-safe séance & spirit board protocols',
      'Bonus Clairvoyance Attunement included in the film',
    ],
    featuredInHero: true,
  },
  {
    id: 'ultimate-guide-2',
    title: 'Reiki The Ultimate Guide Vol. 2',
    subtitle: 'Reiki Healing with Chakras',
    category: 'Books',
    group: 'Books',
    price: 16.72,
    orig: 24.95,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrD_LCEtuVcSuHDO7TP_kP-VWJRvUSb-UAY0d82BjtaNcrjHtq7BiN_7a83Z0QlzA-FEh1wqvGO7mV_HBTKVUaKEvb5o0NoTnzFukXq_runtvo4rwsKkm6gAc6KQIarMi1I3vixVq39bidwaf-CeeJ30FhLmur32y24Q8pmE-q3IdEiGBWNnaW3x2gXetxUJ-gndx4yDi8mUq2VYLcXs4b0ue7xw5_E-tSDACCNfQlHF84Hz-vx8lgEKeXE',
    bg: '#648BC4',
    spine: '#44689E',
    end: '#DFE8DC',
    tilt: 9,
    note: 'Learn Reiki healing integrated with the 7 chakras plus new Reiki healing attunements for all levels.',
    formats: ['Physical Edition', 'Streaming / Digital'],
    includes: [
      'Complete 7-chakra diagnostic and clearing sequences',
      'New Chakra Reiki healing attunements',
      'Illustrated placement charts for self and client work',
    ],
    featuredInHero: true,
  },
  {
    id: 'ultimate-guide-3',
    title: 'Reiki The Ultimate Guide Vol. 3',
    subtitle: 'Aura Attunements & Emotional Healing',
    category: 'Books',
    group: 'Books',
    price: 16.72,
    orig: 24.95,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrDNw7D2lJXM73ymz31-C9-BEghzCVJAjGPaMkskhTbZSCAPYkxTgvg8Spxw5uej5Xl2RAbGGeaSES4YpUeMxSgdfOpUvXiT8Jhp7PgANgliBTsLSTYRmDhpeKiW9Xfx3X5l3MHuEPd9O6Pn9KaF6aDQJ8iNzQ5nvG-24l1cxxBlD5_fYlh1RMES49egK_3U90rNzCIUTCH8klNipP_-iEID5-nj9SwZ4OCdtuovCDY9nnThJ1Jv0YKUv3Q',
    bg: '#1B1E1D',
    spine: '#313634',
    end: '#EAE3F2',
    tilt: -16,
    note: 'Learn new Reiki aura attunements to support mental and emotional balance.',
    formats: ['Physical Edition', 'Streaming / Digital'],
    includes: [
      'Aura field scanning & emotional release methods',
      'Guided Aura Attunement rituals',
      'Tools for dissolving stagnant emotional attachments',
    ],
    featuredInHero: true,
  },
  {
    id: 'ultimate-guide-4',
    title: 'Reiki Ultimate Guide Vol. IV',
    subtitle: 'Past Lives & Soul Retrieval',
    category: 'Books',
    group: 'Books',
    price: 16.72,
    orig: 24.95,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrAvHvOQqiKPMOzkWbJ29oVvQtR6lO_GfHUdiC5aJv662AoYd-2h2tu8r-frejRu7BmPitgxuToNgO6EAk83E7mr3N59MwzTPUAMAarK6YIJp7j6QtkXb02mWC91USItqwjJGMFLNQ3Hm8mGAyMCM4_2kVuuWeS3PEwbClAIIMVb8AtqKCuHqWXt4pgNEw7nM7hJYZjQLpKm_hJy-sBA0RW2aEBWUWJQpSBBiUvooKD0evBGWMO9RDNUZSMN',
    bg: '#2B337A',
    spine: '#1C2259',
    end: '#F7F3EB',
    tilt: 12,
    note: 'Remove psychic debris, explore past lives, and practice soul retrieval with Reiki.',
    formats: ['Physical Edition', 'Streaming / Digital'],
    includes: [
      'Past-life regression & karma clearing with Reiki',
      'Safe shamanic soul retrieval meditations',
      'Clearing psychic debris and ancestral patterns',
    ],
    featuredInHero: true,
  },
  {
    id: 'ultimate-guide-5',
    title: 'Reiki Ultimate Guide Vol. 5',
    subtitle: 'Learn New Psychic Attunements',
    category: 'Books',
    group: 'Books',
    price: 16.72,
    orig: 24.95,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrBX5M4wBm05a2Utp9y84XqPyyMT4s9c-EpSW47u2Rm77AdB2wSptxiKGDztxG0NmV8n0GEq-qGv9fmgSNQP9epNy_RuPnV8kyXKe4aV8vHyuEsV64YYOe19sVlqafYqW9LpSryMoxUNXFqyrl0MQTVn07CJDKuczLcA-mgbadA4A2y1Nq4vpAh-4ChVTW3Zy1IZ-7StnukF1tGjfx_Te7usIVBckj2rJPjeMrANxdZmGiVTM8D6SXNZw1g',
    bg: '#24282A',
    spine: '#3B4043',
    end: '#C5A36B',
    tilt: -7,
    note: "Expand your psychic gifts and healing intuition with Steve Murray's psychic attunements.",
    formats: ['Physical Edition', 'Streaming / Digital'],
    includes: [
      'Psychic Attunements #1–#3 step-by-step guide',
      'Opening clairvoyance, clairsentience & intuition',
      'Ethics and practice-building for intuitive readers',
    ],
    featuredInHero: true,
  },
  {
    id: 'chakra-aura-course',
    title: 'Learn Chakra & Aura Healing',
    subtitle: 'Certification Program',
    category: 'Courses',
    group: 'Courses',
    price: 50.23,
    orig: 194.95,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrDmAr1121HWTNN50tmpn4_MFwNgpaXrQruhBmkTqNZRmFFTbMgyiPdu_wiguK1YLWQG09eLLyu2PBhRHxqa4lgdVwU7jSuChgWgb7qsdyGIfbSCYEEsxFKY6k8qQOMxg0zusGQEgG4I-tZwKLDqalPG_U7WtR5DV1gzpP5vZ2KsOg5T1GqKVxOCeW846cM9hgdJYHyevdcU_VMVVJD54mYP_a3lVbxnMk5d3pxCw5OCBnqu2Nyka4pr6AI',
    bg: '#1F2421',
    spine: '#C5A36B',
    end: '#DFE8DC',
    tilt: 16,
    note: 'Complete Chakra and Aura Healer Certification Program—study at your own pace and receive certification.',
    formats: ['Physical Edition', 'Streaming / Digital'],
    includes: [
      'Official Chakra & Aura Healer Certificate upon completion',
      'Vol. 2 & Vol. 3 books + Chakra/Aura healing videos',
      'Self-paced study with lifetime email support from Steve',
    ],
    featuredInHero: true,
  },
  {
    id: 'animal-psychic',
    title: 'Animal Psychic & Pet Healing',
    subtitle: 'Communication & Reiki for Pets',
    category: 'Books',
    group: 'Books',
    price: 16.72,
    orig: 24.95,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrArw_VKPgM9zCwAlXTkN-eFo9UpmTh6Cqj6z03by3NxDocELucpk5N8WlFdFg672yJEkB8jqKQ172yNWEObi8vxLhBfu8k87YGlGTuvFIYMGyNPc6gTk3nwLy0xKyZrFdzsDc7AbxphVjjMUhy-kjbG3ROGNif3wJNBkMIXX2PN3dg-gGxh4qZzwbMBH1GpAsJZFSme_sEtcKWMkI2y6HoWtMVG9IlOaoMeIVa3-36P9ZQyXTFUuxxT_is',
    bg: '#F4F0E8',
    spine: '#8C3B2B',
    end: '#DFE8DC',
    tilt: -11,
    note: 'Communicate intuitively with companion animals and offer gentle Reiki healing for pets.',
    formats: ['Physical Edition', 'Streaming / Digital'],
    includes: [
      'Telepathic animal communication exercises',
      'Gentle hands-on & distant Reiki for dogs, cats & horses',
      'Compassionate end-of-life comfort techniques',
    ],
    featuredInHero: true,
  },
  {
    id: 'cancer-imagery',
    title: 'Cancer Guided Imagery Program',
    subtitle: 'Radiation, Chemo & Recovery',
    category: 'Digital',
    group: 'Digital',
    price: 16.72,
    orig: 24.95,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrAeoi9gV3hoZealj_FSz4DcxVQUQQkzcGUI2s0ZHenQsO7ZGqm_vYbfU7XaMD_43juIMjnFfcv3kYiBG4cm3OdGBzgVPFxII2qZdfzkt-GLyp8YKL5PN4u_MGRkXSwAHFFoGmoVdkhmWt4AN4Aln6ocNuC80AgZ9MqfB4KB92fuWKoLPuRKENR6iwMjBTtg601-5j5wAbniInTymBglFNQ1XmT-tn4aj2MjemS_9-hOvGZaec-rSpGPM5PY',
    bg: '#1E468C',
    spine: '#133066',
    end: '#F7F3EB',
    tilt: 8,
    note: 'Guided imagery program used in cancer hospitals and outpatient clinics for calm during treatment and recovery.',
    formats: ['Streaming / Digital', 'Physical Edition'],
    includes: [
      'Hospital-tested guided visualizations for chemotherapy & radiation',
      'Deep relaxation & restorative sleep audio sessions',
      'Designed as gentle complementary comfort alongside medical care',
    ],
    featuredInHero: true,
  },
  // Additional Catalog Items (Courses & CDs) for Shop & Certification Pages
  {
    id: 'reiki-master-cert-program',
    title: 'Reiki Master Certification Program',
    subtitle: 'Complete 1st, 2nd & Master Degree Path',
    category: 'Courses',
    group: 'Courses',
    price: 133.35,
    orig: 399.0,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrAtmyNU_JfHVcZ_Bm2wJu5RcRZtqA0Mi0Tr_7cSMrMt7Q_Y44I--ra1-p4RznXcxCAHgIZuNHQkPQC3ywB1WjFExbdiV87YDlrIRyB4oj8iHC5Fb9Kkz8Afw8Fh-pahZ85-eL3ZlaCQMB_OyOUv0nRI_H7_tq9NGr9_CZ1WHA0qpyN-sWPzI0fIiLmK2w2Ro0qQkV42nqfdxkbtY7BFmqvtJErAWaVGh0bJRqnxadFM6sY6nN6blb6HUSzy',
    bg: '#DFE8DC',
    spine: '#243D35',
    end: '#C5A36B',
    tilt: -5,
    note: 'Includes all programs, books, and 1st, 2nd & Master Attunements needed to become a Certified Reiki Master at your own pace.',
    formats: ['Streaming / Digital', 'Physical Edition'],
    includes: [
      'Signed Reiki Master Healer Certificate from Steve Murray',
      'Complete 1st, 2nd & Master Degree video & book curriculum',
      'Eligibility for prior-degree credit if already 1st or 2nd degree',
    ],
  },
  {
    id: 'psychic-cert-program',
    title: 'Psychic Certification Program',
    subtitle: 'Psychic Attunements #1–#3 & Practice Launch',
    category: 'Courses',
    group: 'Courses',
    price: 50.23,
    orig: 194.95,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrBX5M4wBm05a2Utp9y84XqPyyMT4s9c-EpSW47u2Rm77AdB2wSptxiKGDztxG0NmV8n0GEq-qGv9fmgSNQP9epNy_RuPnV8kyXKe4aV8vHyuEsV64YYOe19sVlqafYqW9LpSryMoxUNXFqyrl0MQTVn07CJDKuczLcA-mgbadA4A2y1Nq4vpAh-4ChVTW3Zy1IZ-7StnukF1tGjfx_Te7usIVBckj2rJPjeMrANxdZmGiVTM8D6SXNZw1g',
    bg: '#EAE3F2',
    spine: '#494551',
    end: '#C5A36B',
    tilt: 6,
    note: 'Includes Psychic Attunements #1–#3 and step-by-step training to open clairvoyance and launch your own intuitive reading practice.',
    formats: ['Streaming / Digital', 'Physical Edition'],
    includes: [
      'Official Certified Psychic Practitioner Certificate',
      'Psychic Attunements #1, #2 & #3',
      'Reiki Ultimate Guide Vol. 5 + Companion Video Training',
    ],
  },
  {
    id: 'reiki-music-8cd-set',
    title: 'Complete 8-CD Reiki & Healing Music Set',
    subtitle: 'Ambient Soundscapes for Sessions & Meditation',
    category: 'CDs',
    group: 'CDs',
    price: 53.55,
    orig: 79.95,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrAEY0wvmHlHJMjfgXSR50ecjikxtXMks3Mf7hbpAzSo9_vvH2D44U00P8LSUd6TiMyeJUl-gmhBb4CF0nQnQh6_-1mGowbIXMBoUkpcQJBgm6AMkqqZlHXNDt3gD1IJHpoVTUyew-3nz-VaJn2LSDxatOoVVA7y9gp7JKLUcVJpppYOqwtieTaZ5ABxRD1Af_F0PW3vRAlnHZczAqloBN0385p-VzPjiZU_spmMHRtli_n_PjM5jWPo1bA_',
    bg: '#F4F0E8',
    spine: '#755A29',
    end: '#243D35',
    tilt: -4,
    note: 'Eight harmonic audio albums crafted for Reiki healing sessions, chakra balancing, grounding, and deep meditative rest.',
    formats: ['Physical Edition', 'Streaming / Digital'],
    includes: [
      '8 complete healing albums (over 8 hours of uninterrupted music)',
      'Subtle 3-minute session bell chimes option',
      'Royalty-free for use in your private healing studio',
    ],
  },
  {
    id: 'grounding-aura-cd',
    title: 'Grounding, Aura & Chakra Guided Meditation CD',
    subtitle: 'Daily Energetic Hygiene & Protection',
    category: 'CDs',
    group: 'CDs',
    price: 13.37,
    orig: 19.95,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrD_LCEtuVcSuHDO7TP_kP-VWJRvUSb-UAY0d82BjtaNcrjHtq7BiN_7a83Z0QlzA-FEh1wqvGO7mV_HBTKVUaKEvb5o0NoTnzFukXq_runtvo4rwsKkm6gAc6KQIarMi1I3vixVq39bidwaf-CeeJ30FhLmur32y24Q8pmE-q3IdEiGBWNnaW3x2gXetxUJ-gndx4yDi8mUq2VYLcXs4b0ue7xw5_E-tSDACCNfQlHF84Hz-vx8lgEKeXE',
    bg: '#DFE8DC',
    spine: '#243D35',
    end: '#F7F3EB',
    tilt: 7,
    note: "Voice-guided daily energy clearing, chakra alignment, and psychic shielding with Steve Murray's soothing spoken cadence.",
    formats: ['Physical Edition', 'Streaming / Digital'],
    includes: [
      'Morning Grounding & Aura Shielding track (18 min)',
      'Full 7-Chakra Balancing meditation (28 min)',
      'Evening Energetic Release & Rest track (20 min)',
    ],
  },
];

export const CERTIFICATION_COURSES: CertificationCourse[] = [
  {
    id: 'reiki-master',
    productId: 'reiki-master-cert-program',
    anchor: 'reiki-master',
    kicker: 'Complete Mastery · 33% Off',
    title: 'Reiki Master Certification Program',
    subtitle: 'From Beginner to Certified Reiki Master Teacher',
    description:
      'Includes all programs, books, and 1st, 2nd & Master Attunements needed to become a Certified Reiki Master. Study entirely at your own pace with direct guidance from Steve Murray.',
    priceMin: 133.35,
    priceMax: 153.35,
    origMin: 399.0,
    origMax: 419.0,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrAtmyNU_JfHVcZ_Bm2wJu5RcRZtqA0Mi0Tr_7cSMrMt7Q_Y44I--ra1-p4RznXcxCAHgIZuNHQkPQC3ywB1WjFExbdiV87YDlrIRyB4oj8iHC5Fb9Kkz8Afw8Fh-pahZ85-eL3ZlaCQMB_OyOUv0nRI_H7_tq9NGr9_CZ1WHA0qpyN-sWPzI0fIiLmK2w2Ro0qQkV42nqfdxkbtY7BFmqvtJErAWaVGh0bJRqnxadFM6sY6nN6blb6HUSzy',
    attunements: ['1st Degree Self-Healing', '2nd Degree Distant Healing', 'Master Symbol & Teacher Attunement'],
    curriculum: [
      '21st Century Reiki Updated Methods Book & Downloadable Bonus Files',
      'Become a 21st Century Reiki Master Video Program',
      'Reiki Master Attunement & Master Symbol Activation',
      'Signed Certificate of Mastery mailed or delivered digitally',
    ],
    priorCreditNote: 'Already 1st or 2nd degree certified? Receive credit for prior training and save up to $65.',
  },
  {
    id: 'chakra-aura',
    productId: 'chakra-aura-course',
    anchor: 'chakra-aura',
    kicker: 'Energy Anatomy · Self-Paced',
    title: 'Chakra & Aura Healer Certification',
    subtitle: 'Subtle Body Diagnostics, Clearing & Balancing',
    description:
      'Master chakra balancing, aura attunements, and energy clearing. No prior Reiki Master degree required—ideal for new energy workers and experienced practitioners alike.',
    priceMin: 50.23,
    priceMax: 70.23,
    origMin: 194.95,
    origMax: 214.95,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrDmAr1121HWTNN50tmpn4_MFwNgpaXrQruhBmkTqNZRmFFTbMgyiPdu_wiguK1YLWQG09eLLyu2PBhRHxqa4lgdVwU7jSuChgWgb7qsdyGIfbSCYEEsxFKY6k8qQOMxg0zusGQEgG4I-tZwKLDqalPG_U7WtR5DV1gzpP5vZ2KsOg5T1GqKVxOCeW846cM9hgdJYHyevdcU_VMVVJD54mYP_a3lVbxnMk5d3pxCw5OCBnqu2Nyka4pr6AI',
    attunements: ['Chakra Energy Center Attunement', 'Mental & Emotional Aura Attunement'],
    curriculum: [
      'Reiki The Ultimate Guide Vol. 2 (Healing with Chakras)',
      'Reiki The Ultimate Guide Vol. 3 (Aura Attunements)',
      'Guided Chakra & Aura Clearing Video & Audio Sessions',
      'Official Chakra & Aura Healer Certification',
    ],
    priorCreditNote: 'Open to all experience levels—no prerequisite Reiki certification required.',
  },
  {
    id: 'psychic',
    productId: 'psychic-cert-program',
    anchor: 'psychic',
    kicker: 'Intuitive Development · Certified',
    title: 'Psychic Certification Program',
    subtitle: 'Clairvoyance, Intuition & Professional Reading Ethics',
    description:
      'Includes Psychic Attunements #1–#3 and comprehensive training to open clairvoyance, read energy accurately, and launch your own compassionate intuitive practice.',
    priceMin: 50.23,
    priceMax: 70.23,
    origMin: 194.95,
    origMax: 214.95,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrBX5M4wBm05a2Utp9y84XqPyyMT4s9c-EpSW47u2Rm77AdB2wSptxiKGDztxG0NmV8n0GEq-qGv9fmgSNQP9epNy_RuPnV8kyXKe4aV8vHyuEsV64YYOe19sVlqafYqW9LpSryMoxUNXFqyrl0MQTVn07CJDKuczLcA-mgbadA4A2y1Nq4vpAh-4ChVTW3Zy1IZ-7StnukF1tGjfx_Te7usIVBckj2rJPjeMrANxdZmGiVTM8D6SXNZw1g',
    attunements: ['Psychic Attunement #1', 'Psychic Attunement #2', 'Psychic Attunement #3'],
    curriculum: [
      'Reiki Ultimate Guide Vol. 5 (Psychic Attunements)',
      'Clairvoyance, Clairsentience & Mediumship Foundations',
      'Client Session Structure & Energetic Boundaries',
      'Signed Certified Psychic Practitioner Diploma',
    ],
    priorCreditNote: 'Combine with Reiki Master Certification for comprehensive spiritual practitioner credentials.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-master-included',
    category: 'Courses',
    question: 'What is included in the Reiki Master Healer Certification Course?',
    answer:
      'The Reiki Master Healer Certification Course includes all the programs, books, and 1st, 2nd, and Master Attunements you need to become a Certified Reiki Master at your own pace, plus your signed certificate upon completion.',
  },
  {
    id: 'faq-prior-credit',
    category: 'Courses',
    question: 'I am already 1st or 2nd degree Reiki certified. Do I get credit?',
    answer:
      'Yes. You can continue your Reiki study with Steve Murray and receive credit for what you have already accomplished, completing only the programs you are missing.',
  },
  {
    id: 'faq-formats',
    category: 'Formats',
    question: 'Are programs available in both physical and digital streaming formats?',
    answer:
      'Yes. All programs are available in physical books/DVDs/CDs (with Free USA Shipping) or instant digital streaming and downloadable formats.',
  },
  {
    id: 'faq-bonus-codes',
    category: 'Shipping & Offers',
    question: 'How do I claim my 3 free downloadable files or bonus titles?',
    answer:
      'If you purchased "21st Century Reiki Updated Methods," enter the code inside your book on the Product Detail page to unlock your 3 free files. For orders over $49 (2 free single titles) or $99 (4 free single titles), select your bonus titles right in Checkout.',
  },
  {
    id: 'faq-shipping',
    category: 'Shipping & Offers',
    question: 'How does shipping work for USA and international orders?',
    answer:
      'All physical books, DVDs, CDs, and certification kits ship free anywhere in the United States. International orders ship at a single low flat foreign shipping rate, while Streaming & Digital Editions are delivered immediately worldwide with zero shipping cost.',
  },
  {
    id: 'faq-sessions',
    category: 'Sessions',
    question: 'What happens during a free consultation for a Healing Session or Psychic Reading?',
    answer:
      'Your complimentary consultation gives you a calm space to share your questions, wellness intentions, or loved ones you hope to connect with so Steve can recommend the best session format. Spiritual wellness sessions are complementary practices and not a substitute for licensed medical care.',
  },
];

export const BONUS_SINGLE_TITLES = [
  'Guided Morning Grounding Audio',
  '7-Chakra Balancing Visualization',
  'Reiki Distance Healing Protocol PDF',
  'Clairvoyance Opening Meditation',
  'Aura Shielding & Protection Guide',
  'Pet Reiki Gentle Touch Manual',
];
