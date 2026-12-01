/**
 * ====================================================================
 * DATA TOKO ALLYOUNEED & PRICELIST LENGKAP RESELLER APK
 * Owner: Al | Store: allyouneed | Link WA Resmi
 * Lengkap dengan Catatan (Notes) Detail Sesuai PL Asli
 * ====================================================================
 */

const STORE_CONFIG = {
  storeName: "all",
  ownerName: "Al",
  storeHandle: "@allyouneed",
  storeBio: "welcome to allyouneed! happy shopping!",
  
  // Link WhatsApp & Twitter Resmi
  whatsappLink: "https://wa.me/message/XRQLUTK4S6FWE1",
  twitterLink: "https://x.com/cai4everlove",
  twitterHandle: "@cai4everlove",

  // Gambar QRIS Pembayaran
  qrisImage: "./assets/images/qris.png",

  // Jam Operasional
  workingHours: "08:00 - 23:00 WIB (Fast Response)",

  // Daftar Rekening Pembayaran
  paymentMethods: [
    { name: "QRIS All Payment", account: "Scan Semua E-Wallet", owner: "allyouneed", icon: "fa-solid fa-qrcode" },
  ],

  // Syarat dan Ketentuan (SnK) Toko
  rules: [
    "no rush orders and reports (semua diproses urut & teliti)",
    "strictly payment first policy (pembayaran di awal)",
    "no cancellations of orders jika pesanan sudah diproses",
    "kirim bukti transfer setelah melakukan pembayaran",
    "jangan hapus riwayat chat transaksi",
    "tanyakan ketersediaan stok terlebih dahulu ke admin",
    "100% legal dan full garansi sesuai ketentuan produk",
    "proses rata-rata 1 - 30 menit (maksimal 1x24 jam)",
    "klaim garansi maksimal 1x24 jam pasti dibantu hingga selesai"
  ]
};

// Kategori Pricelist
const PRICELIST_CATEGORIES = [
  { id: "all", name: "Semua", icon: "fa-solid fa-border-all" },
  { id: "entertainment", name: "Entertainment", icon: "fa-solid fa-film" },
  { id: "music", name: "Music", icon: "fa-solid fa-headphones" },
  { id: "education", name: "Education & AI", icon: "fa-solid fa-brain" },
  { id: "editing", name: "Editing & Photo", icon: "fa-solid fa-wand-magic-sparkles" },
  { id: "others", name: "Another Application", icon: "fa-solid fa-cubes" }
];

// DAFTAR LENGKAP PRICELIST DENGAN HARGA USER & CATATAN ASLI
const PRICELIST = [
  // ==================== ENTERTAINMENT & STREAMING ====================
  {
    id: "netflix",
    name: "Netflix",
    category: "entertainment",
    startingPrice: "4k",
    logo: "./assets/images/logos/netflix.png",
    notes: [
      "fixing time 0-3 hari",
      "billing indonesia"
    ],
    variants: [
      { type: "1P1U", items: [
        { duration: "1 Hari", price: "5k" },
        { duration: "2 Hari", price: "7k" },
        { duration: "3 Hari", price: "9k" },
        { duration: "7 Hari", price: "13k" },
        { duration: "1 Bulan", price: "31k" },
        { duration: "2 Bulan", price: "60k" },
        { duration: "3 Bulan", price: "90k" }
      ]},
      { type: "1P2U", items: [
        { duration: "1 Hari", price: "4k" },
        { duration: "2 Hari", price: "7k" },
        { duration: "3 Hari", price: "9k" },
        { duration: "7 Hari", price: "11k" },
        { duration: "1 Bulan", price: "16k" },
        { duration: "2 Bulan", price: "32k" },
        { duration: "3 Bulan", price: "48k" }
      ]},
      { type: "Semi Private", items: [
        { duration: "1 Bulan", price: "33k" },
        { duration: "2 Bulan", price: "65k" },
        { duration: "3 Bulan", price: "95k" }
      ]},
      { type: "Private", items: [
        { duration: "1 Bulan", price: "158k" }
      ]}
    ]
  },
  {
    id: "wetv",
    name: "WeTV",
    category: "entertainment",
    startingPrice: "2k",
    logo: "./assets/images/logos/wetv.png",
    notes: [
      "acc seller",
      "login di TV only private"
    ],
    variants: [
      { type: "Sharing 6U", items: [
        { duration: "1 Hari", price: "2k" },
        { duration: "1 Bulan", price: "10k" }
      ]},
      { type: "Sharing 3U (Antilimit)", items: [
        { duration: "1 Bulan", price: "15k" }
      ]},
      { type: "Private", items: [
        { duration: "1 Bulan", price: "32k" }
      ]}
    ]
  },
  {
    id: "vidio-platinum",
    name: "Vidio Platinum",
    category: "entertainment",
    startingPrice: "4k",
    logo: "./assets/images/logos/vidio-platinum.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "All Device", items: [
        { duration: "Priv 1 Hari", price: "8k" },
        { duration: "Priv 3 Hari", price: "15k" },
        { duration: "Priv 7 Hari", price: "24k" },
        { duration: "Priv 1 Bulan", price: "45k" },
        { duration: "Sharing 1 Bulan", price: "26k" }
      ]},
      { type: "Mobile", items: [
        { duration: "Priv 1 Hari", price: "5k" },
        { duration: "Priv 3 Hari", price: "13k" },
        { duration: "Priv 7 Hari", price: "20k" },
        { duration: "Priv 1 Bulan", price: "28k" },
        { duration: "Sharing 1 Bulan", price: "22k" }
      ]},
      { type: "TV", items: [
        { duration: "Priv 1 Hari", price: "4k" },
        { duration: "Priv 3 Hari", price: "10k" },
        { duration: "Priv 7 Hari", price: "15k" },
        { duration: "Priv 1 Bulan", price: "17k" },
        { duration: "Sharing 1 Bulan", price: "10k" }
      ]}
    ]
  },
  {
    id: "viu",
    name: "Viu",
    category: "entertainment",
    startingPrice: "500p",
    logo: "./assets/images/logos/viu.png",
    notes: [
      "acc seller",
      "durasi harian–6 bulan full garansi",
      "durasi 1 tahun garansi 6 bulan"
    ],
    variants: [
      { type: "Sharing", items: [
        { duration: "1 Bulan", price: "5k" },
        { duration: "1 Tahun", price: "10k" }
      ]},
      { type: "Private Biasa", items: [
        { duration: "1 Hari", price: "500p" },
        { duration: "1 Bulan", price: "5k" },
        { duration: "2 Bulan", price: "8k" },
        { duration: "1 Tahun", price: "15k" }
      ]},
      { type: "Private Antilimit", items: [
        { duration: "1 Hari", price: "800p" },
        { duration: "1 Bulan", price: "7k" },
        { duration: "2 Bulan", price: "10k" },
        { duration: "1 Tahun", price: "15k" },
        { duration: "Lifetime", price: "25k" }
      ]},
      { type: "VIU+ Sharing", items: [
        { duration: "1 Bulan", price: "40k" }
      ]}
    ]
  },
  {
    id: "disney-hotstar",
    name: "Disney+ Hotstar",
    category: "entertainment",
    startingPrice: "5k",
    logo: "./assets/images/logos/disney-hotstar.png",
    notes: [
      "private nomor customer",
      "acc seller full garansi"
    ],
    variants: [
      { type: "Sharing Premium", items: [
        { duration: "n Hari (Per Hari)", price: "5k/hari" },
        { duration: "1 Bulan (6U)", price: "28k" },
        { duration: "1 Bulan (10U)", price: "20k" }
      ]},
      { type: "Private", items: [
        { duration: "1 Bulan (Std)", price: "82k" },
        { duration: "1 Bulan (Premium)", price: "98k" }
      ]}
    ]
  },
  {
    id: "youku",
    name: "Youku",
    category: "entertainment",
    startingPrice: "700p",
    logo: "./assets/images/logos/youku.png",
    notes: [
      "akun seller",
      "login google/biasa",
      "tidak bisa login di tv kecuali priv"
    ],
    variants: [
      { type: "Sharing", items: [
        { duration: "n Hari (Per Hari)", price: "700p/hari" },
        { duration: "1 Bulan", price: "8k" },
        { duration: "3 Bulan", price: "12k" },
        { duration: "1 Tahun", price: "20k" }
      ]},
      { type: "Private", items: [
        { duration: "1 Bulan", price: "35k" }
      ]}
    ]
  },
  {
    id: "iqiyi",
    name: "iQIYI",
    category: "entertainment",
    startingPrice: "2,5k",
    logo: "./assets/images/logos/iqiyi.png",
    notes: [
      "akun seller",
      "tidak bisa login di tv kecuali priv"
    ],
    variants: [
      { type: "Share Premium", items: [
        { duration: "1 Hari", price: "2,5k" },
        { duration: "3 Hari", price: "6k" },
        { duration: "7 Hari", price: "9k" },
        { duration: "1 Bulan", price: "10k" },
        { duration: "3 Bulan", price: "15k" },
        { duration: "1 Tahun", price: "25k" }
      ]},
      { type: "Share Standard", items: [
        { duration: "1 Bulan", price: "8k" }
      ]},
      { type: "Private Standard", items: [
        { duration: "1 Bulan", price: "27k" }
      ]},
      { type: "Private Premium", items: [
        { duration: "1 Bulan", price: "32k" }
      ]}
    ]
  },
  {
    id: "hbo-max",
    name: "HBO Max",
    category: "entertainment",
    startingPrice: "20k",
    logo: "./assets/images/logos/hbo-max.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Standard Sharing", items: [
        { duration: "1 Bulan", price: "20k" }
      ]},
      { type: "Standard Private", items: [
        { duration: "1 Bulan", price: "28k" }
      ]},
      { type: "Ultimate Sharing", items: [
        { duration: "1 Bulan", price: "20k" }
      ]},
      { type: "Ultimate Private", items: [
        { duration: "1 Bulan", price: "55k" }
      ]}
    ]
  },
  {
    id: "amazon-prime",
    name: "Prime Video",
    category: "entertainment",
    startingPrice: "2k",
    logo: "./assets/images/logos/amazon-prime.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Sharing (3U)", items: [
        { duration: "1 Hari", price: "2k" },
        { duration: "3 Hari", price: "5k" },
        { duration: "7 Hari", price: "9k" },
        { duration: "1 Bulan", price: "11k" }
      ]},
      { type: "Private", items: [
        { duration: "1 Bulan", price: "13k" }
      ]}
    ]
  },
  {
    id: "melolo",
    name: "Melolo",
    category: "entertainment",
    startingPrice: "10k",
    logo: "./assets/images/logos/melolo.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Sharing", items: [
        { duration: "1 Bulan", price: "10k" }
      ]}
    ]
  },
  {
    id: "bstation",
    name: "Bstation",
    category: "entertainment",
    startingPrice: "9k",
    logo: "./assets/images/logos/bstation.png",
    notes: [
      "akun seller",
      "tidak bisa login di tv kecuali priv"
    ],
    variants: [
      { type: "Sharing", items: [
        { duration: "1 Bulan", price: "9k" },
        { duration: "3 Bulan", price: "13k" },
        { duration: "6 Bulan", price: "15k" },
        { duration: "1 Tahun", price: "17k" }
      ]},
      { type: "Private", items: [
        { duration: "1 Bulan", price: "35k" }
      ]}
    ]
  },
  {
    id: "crunchyroll",
    name: "Crunchyroll",
    category: "entertainment",
    startingPrice: "9k",
    logo: "./assets/images/logos/crunchyroll.png",
    notes: [
      "akun seller",
      "bisa download film",
      "bisa pakai vpn jika anime tidak ada"
    ],
    variants: [
      { type: "Sharing", items: [
        { duration: "1 Bulan", price: "9k" },
        { duration: "1 Tahun", price: "20k" }
      ]},
      { type: "Private", items: [
        { duration: "1 Bulan", price: "29k" }
      ]}
    ]
  },
  {
    id: "loklok",
    name: "Loklok",
    category: "entertainment",
    startingPrice: "20k",
    logo: "./assets/images/logos/loklok.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Share Basic (3U)", items: [
        { duration: "1 Bulan", price: "20k" }
      ]},
      { type: "Share Standard (3U)", items: [
        { duration: "1 Bulan", price: "24k" }
      ]},
      { type: "Private", items: [
        { duration: "40 Hari", price: "40k" }
      ]}
    ]
  },
  {
    id: "catchplay",
    name: "Catchplay+",
    category: "entertainment",
    startingPrice: "10k",
    logo: "./assets/images/logos/catchplay.png",
    notes: [
      "login di web/app",
      "tidak termasuk single rent/buy"
    ],
    variants: [
      { type: "Sharing", items: [
        { duration: "1 Bulan", price: "10k" },
        { duration: "6 Bulan", price: "23k" },
        { duration: "1 Tahun", price: "27k" }
      ]}
    ]
  },
  {
    id: "drakor-id",
    name: "Drakor.id",
    category: "entertainment",
    startingPrice: "7k",
    logo: "./assets/images/logos/drakor-id.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Sharing", items: [
        { duration: "1 Bulan", price: "7k" },
        { duration: "3 Bulan", price: "14k" },
        { duration: "6 Bulan", price: "20k" },
        { duration: "1 Tahun", price: "21k" }
      ]}
    ]
  },
  {
    id: "dramaboss",
    name: "DramaBoss",
    category: "entertainment",
    startingPrice: "21k",
    logo: "./assets/images/logos/dramaboss.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Sharing", items: [
        { duration: "1 Tahun", price: "21k" }
      ]}
    ]
  },
  {
    id: "dramabox",
    name: "DramaBox",
    category: "entertainment",
    startingPrice: "8k",
    logo: "./assets/images/logos/dramabox.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Sharing", items: [
        { duration: "7 Hari", price: "8k" },
        { duration: "1 Bulan", price: "14k" }
      ]}
    ]
  },
  {
    id: "flextv",
    name: "FlexTV",
    category: "entertainment",
    startingPrice: "11k",
    logo: "./assets/images/logos/flextv.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Sharing", items: [
        { duration: "1 Bulan", price: "11k" }
      ]}
    ]
  },
  {
    id: "gagaoolala",
    name: "GagaOOLala",
    category: "entertainment",
    startingPrice: "12k",
    logo: "./assets/images/logos/gagaoolala.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Sharing", items: [
        { duration: "1 Bulan", price: "12k" }
      ]}
    ]
  },
  {
    id: "moviebox",
    name: "Moviebox",
    category: "entertainment",
    startingPrice: "9k",
    logo: "./assets/images/logos/moviebox.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Sharing", items: [
        { duration: "1 Bulan", price: "9k" },
        { duration: "3 Bulan", price: "14k" },
        { duration: "1 Tahun", price: "20k" }
      ]}
    ]
  },
  {
    id: "reelshort",
    name: "ReelShort",
    category: "entertainment",
    startingPrice: "12k",
    logo: "./assets/images/logos/reelshort.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Sharing", items: [
        { duration: "1 Bulan", price: "12k" },
        { duration: "3 Bulan", price: "22k" },
        { duration: "6 Bulan", price: "31k" }
      ]}
    ]
  },
  {
    id: "sunsiroll",
    name: "Sunsiroll",
    category: "entertainment",
    startingPrice: "17k",
    logo: "./assets/images/logos/sunsiroll.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Sharing", items: [
        { duration: "1 Tahun", price: "17k" }
      ]}
    ]
  },
  {
    id: "viki",
    name: "Viki",
    category: "entertainment",
    startingPrice: "16k",
    logo: "./assets/images/logos/viki.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Sharing", items: [
        { duration: "1 Bulan", price: "16k" }
      ]},
      { type: "Private", items: [
        { duration: "1 Bulan", price: "31k" }
      ]}
    ]
  },
  {
    id: "wibuku",
    name: "Wibuku",
    category: "entertainment",
    startingPrice: "10k",
    logo: "./assets/images/logos/wibuku.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Sharing", items: [
        { duration: "1 Bulan", price: "10k" },
        { duration: "6 Bulan", price: "18k" },
        { duration: "1 Tahun", price: "25k" }
      ]}
    ]
  },
  {
    id: "vision-paytv",
    name: "Vision+",
    category: "entertainment",
    startingPrice: "11k",
    logo: "./assets/images/logos/vision-paytv.png",
    notes: [
      "akun seller",
      "login email",
      "soccer channel, bein sport (2,4,5), sportstar 1&2, spotv 1&2"
    ],
    variants: [
      { type: "Premium Sharing", items: [
        { duration: "7 Hari", price: "11k" },
        { duration: "1 Bulan", price: "15k" }
      ]},
      { type: "Premium + Beinsport Sharing", items: [
        { duration: "1 Bulan", price: "16k" }
      ]},
      { type: "Premium + Beinsport Private", items: [
        { duration: "1 Bulan", price: "27k" }
      ]}
    ]
  },
  {
    id: "mangotv",
    name: "Mango TV",
    category: "entertainment",
    startingPrice: "15k",
    logo: "./assets/images/logos/mangotv.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Sharing (VIP)", items: [
        { duration: "1 Bulan", price: "15k" }
      ]},
      { type: "Sharing (SVIP)", items: [
        { duration: "1 Bulan", price: "17k" }
      ]}
    ]
  },
  {
    id: "apple-tv",
    name: "Apple TV",
    category: "entertainment",
    startingPrice: "28k",
    logo: "./assets/images/logos/apple-tv.png",
    notes: [
      "web only"
    ],
    variants: [
      { type: "Sharing 3U", items: [
        { duration: "1 Bulan", price: "28k" }
      ]},
      { type: "Priv", items: [
        { duration: "1 Bulan", price: "40k" }
      ]}
    ]
  },
  {
    id: "dramawave",
    name: "DramaWave",
    category: "entertainment",
    startingPrice: "26k",
    logo: "./assets/images/logos/dramawave.png",
    notes: [
      "web only"
    ],
    variants: [
      { type: "Priv", items: [
        { duration: "1 Bulan", price: "26k" }
      ]}
    ]
  },
  {
    id: "maxstream",
    name: "MAXstream",
    category: "entertainment",
    startingPrice: "67k",
    logo: "./assets/images/logos/maxstream.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Premium", items: [
        { duration: "1 Bulan", price: "67k" }
      ]}
    ]
  },
  {
    id: "mola-tv",
    name: "Mola TV",
    category: "entertainment",
    startingPrice: "65k",
    logo: "./assets/images/logos/mola-tv.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Premium", items: [
        { duration: "1 Bulan", price: "65k" }
      ]}
    ]
  },
  {
    id: "permen-comic",
    name: "Permen Comic",
    category: "entertainment",
    startingPrice: "12k",
    logo: "./assets/images/logos/permen-comic.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Premium", items: [
        { duration: "1 Bulan", price: "12k" }
      ]}
    ]
  },
  {
    id: "rcti",
    name: "RCTI+",
    category: "entertainment",
    startingPrice: "39k",
    logo: "./assets/images/logos/rcti.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Premium", items: [
        { duration: "1 Bulan", price: "39k" }
      ]}
    ]
  },
  {
    id: "reels-drama",
    name: "Reels Drama",
    category: "entertainment",
    startingPrice: "94k",
    logo: "./assets/images/logos/reels-drama.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Premium", items: [
        { duration: "1 Bulan", price: "94k" }
      ]}
    ]
  },

  // ==================== MUSIC ====================
  {
    id: "spotify",
    name: "Spotify Premium",
    category: "music",
    startingPrice: "16k",
    logo: "./assets/images/logos/spotify.png",
    notes: [
      "fullgar = full garansi",
      "nogar = no garansi"
    ],
    variants: [
      { type: "Famplan", items: [
        { duration: "1 Bulan (Nogar)", price: "16k" },
        { duration: "1 Bulan (Fullgar)", price: "18k" },
        { duration: "2 Bulan (Fullgar)", price: "30k" }
      ]},
      { type: "Indplan (Fullgar)", items: [
        { duration: "1 Bulan", price: "24k" }
      ]}
    ]
  },
  {
    id: "youtube",
    name: "YouTube Premium",
    category: "music",
    startingPrice: "7k",
    logo: "./assets/images/logos/youtube.png",
    notes: [
      "acc seller tambahan biaya ask before order",
      "indplan butuh gmail fresh",
      "limit gabung famili 2x/tahun"
    ],
    variants: [
      { type: "Famplan", items: [
        { duration: "1 Bulan", price: "7k" },
        { duration: "n Bulan", price: "7k/bulan" }
      ]},
      { type: "Indplan", items: [
        { duration: "1 Bulan", price: "10k" },
        { duration: "n Bulan", price: "10k/bulan" }
      ]},
      { type: "Mixplan", items: [
        { duration: "3 Bulan", price: "30k" },
        { duration: "5 Bulan", price: "50k" }
      ]}
    ]
  },
  {
    id: "apple-music",
    name: "Apple Music",
    category: "music",
    startingPrice: "9k",
    logo: "./assets/images/logos/apple-music.png",
    notes: [
      "acc buyer",
      "via invite link"
    ],
    variants: [
      { type: "Indplan (Android Only)", items: [
        { duration: "1 Bulan", price: "13k" }
      ]},
      { type: "Famplan (iOS/Android)", items: [
        { duration: "1 Bulan", price: "9k" }
      ]}
    ]
  },
  {
    id: "deezer",
    name: "Deezer",
    category: "music",
    startingPrice: "10k",
    logo: "./assets/images/logos/deezer.png",
    notes: [
      "acc buyer wajib fresh"
    ],
    variants: [
      { type: "Famplan", items: [
        { duration: "1 Bulan", price: "10k" }
      ]}
    ]
  },

  // ==================== EDUCATION, AI & PRODUCTIVITY ====================
  {
    id: "chatgpt-go",
    name: "ChatGPT",
    category: "education",
    startingPrice: "9k",
    logo: "./assets/images/logos/chatgpt-go.png",
    notes: [
      "akun seller",
      "plus 8u / go 8u & 5u"
    ],
    variants: [
      { type: "Plus Sharing (8U)", items: [
        { duration: "1 Hari", price: "9k" },
        { duration: "3 Hari", price: "13k" },
        { duration: "7 Hari", price: "21k" },
        { duration: "1 Bulan", price: "45k" }
      ]},
      { type: "Go Sharing (8U)", items: [
        { duration: "1 Hari", price: "10k" },
        { duration: "3 Hari", price: "14k" },
        { duration: "7 Hari", price: "19k" },
        { duration: "1 Bulan", price: "21k" }
      ]},
      { type: "Go Sharing (5U)", items: [
        { duration: "1 Hari", price: "12k" },
        { duration: "3 Hari", price: "17k" },
        { duration: "7 Hari", price: "23k" },
        { duration: "1 Bulan", price: "27k" }
      ]}
    ]
  },
  {
    id: "perplexity",
    name: "Perplexity AI",
    category: "education",
    startingPrice: "20k",
    logo: "./assets/images/logos/perplexity.png",
    notes: [
      "akun seller",
      "full garansi"
    ],
    variants: [
      { type: "Sharing", items: [
        { duration: "1 Bulan", price: "20k" }
      ]},
      { type: "Private", items: [
        { duration: "1 Bulan", price: "24k" }
      ]}
    ]
  },
  {
    id: "gemini",
    name: "Gemini AI",
    category: "education",
    startingPrice: "10k",
    logo: "./assets/images/logos/gemini.png",
    notes: [
      "invite email",
      "akun seller +3k /buyer",
      "full garansi"
    ],
    variants: [
      { type: "Plan Plus", items: [
        { duration: "1 Bulan", price: "10k" },
        { duration: "2 Bulan", price: "13k" },
        { duration: "3 Bulan", price: "19k" },
        { duration: "1 Tahun", price: "45k" }
      ]},
      { type: "Pro", items: [
        { duration: "1 Bulan", price: "15k" },
        { duration: "2 Bulan", price: "23k" },
        { duration: "3 Bulan", price: "40k" },
        { duration: "1 Tahun", price: "64k" }
      ]}
    ]
  },
  {
    id: "zoom",
    name: "Zoom Pro",
    category: "education",
    startingPrice: "11k",
    logo: "./assets/images/logos/zoom.png",
    notes: [
      "akun private 100 peserta"
    ],
    variants: [
      { type: "Private (100 Peserta)", items: [
        { duration: "1 Minggu", price: "11k" },
        { duration: "2 Minggu", price: "17k" },
        { duration: "1 Bulan", price: "20k" }
      ]}
    ]
  },
  {
    id: "duolingo-super",
    name: "Duolingo Super",
    category: "education",
    startingPrice: "8k",
    logo: "./assets/images/logos/duolingo-super.png",
    notes: [
      "famplan",
      "full garansi"
    ],
    variants: [
      { type: "Famplan", items: [
        { duration: "2 Minggu", price: "8k" },
        { duration: "1 Bulan", price: "10k" },
        { duration: "2 Bulan", price: "15k" }
      ]}
    ]
  },
  {
    id: "microsoft-365",
    name: "Microsoft 365",
    category: "education",
    startingPrice: "10k",
    logo: "./assets/images/logos/microsoft-365.png",
    notes: [
      "via invite famplan"
    ],
    variants: [
      { type: "Famplan", items: [
        { duration: "1 Bulan", price: "10k" },
        { duration: "2 Bulan", price: "14k" }
      ]}
    ]
  },
  {
    id: "wps",
    name: "WPS Office",
    category: "education",
    startingPrice: "17k",
    logo: "./assets/images/logos/wps.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Sharing", items: [
        { duration: "1 Bulan (+AI)", price: "17k" },
        { duration: "1 Tahun", price: "28k" }
      ]},
      { type: "Private", items: [
        { duration: "1 Bulan", price: "30k" }
      ]}
    ]
  },
  {
    id: "grammarly",
    name: "Grammarly",
    category: "education",
    startingPrice: "16k",
    logo: "./assets/images/logos/grammarly.png",
    notes: [
      "akun seller/buyer",
      "full garansi"
    ],
    variants: [
      { type: "Sharing", items: [
        { duration: "1 Bulan", price: "16k" }
      ]},
      { type: "Private", items: [
        { duration: "1 Bulan", price: "31k" }
      ]}
    ]
  },
  {
    id: "quillbot",
    name: "QuillBot",
    category: "education",
    startingPrice: "17k",
    logo: "./assets/images/logos/quillbot.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Sharing", items: [
        { duration: "1 Bulan", price: "17k" }
      ]}
    ]
  },
  {
    id: "scribd",
    name: "Scribd",
    category: "education",
    startingPrice: "6k",
    logo: "./assets/images/logos/scribd.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Sharing", items: [
        { duration: "1 Bulan", price: "6k" }
      ]},
      { type: "Private", items: [
        { duration: "1 Bulan", price: "12k" }
      ]}
    ]
  },
  {
    id: "wattpad",
    name: "Wattpad Premium",
    category: "education",
    startingPrice: "12k",
    logo: "./assets/images/logos/wattpad.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Sharing", items: [
        { duration: "1 Bulan", price: "12k" },
        { duration: "1 Tahun", price: "22k" }
      ]}
    ]
  },
  {
    id: "fizzo",
    name: "Fizzo Novel",
    category: "education",
    startingPrice: "10,5k",
    logo: "./assets/images/logos/fizzo.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Sharing", items: [
        { duration: "1 Bulan", price: "10,5k" },
        { duration: "1 Tahun", price: "19k" }
      ]}
    ]
  },
  {
    id: "kilonotes",
    name: "Kilonotes",
    category: "education",
    startingPrice: "21k",
    logo: "./assets/images/logos/kilonotes.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Premium", items: [
        { duration: "1 Bulan", price: "21k" }
      ]}
    ]
  },
  {
    id: "goodnotes",
    name: "GoodNotes",
    category: "education",
    startingPrice: "25k",
    logo: "./assets/images/logos/goodnotes.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Premium", items: [
        { duration: "6 Bulan", price: "25k" }
      ]}
    ]
  },
  {
    id: "brainly",
    name: "Brainly Plus",
    category: "education",
    startingPrice: "24k",
    logo: "./assets/images/logos/brainly.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Premium", items: [
        { duration: "6 Bulan", price: "24k" }
      ]}
    ]
  },
  {
    id: "mathway",
    name: "Mathway",
    category: "education",
    startingPrice: "16k",
    logo: "./assets/images/logos/mathway.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Premium", items: [
        { duration: "6 Bulan", price: "16k" }
      ]}
    ]
  },
  {
    id: "claude-ai",
    name: "Claude AI",
    category: "education",
    startingPrice: "21k",
    logo: "./assets/images/logos/claude-ai.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Sharing 5U", items: [
        { duration: "1 Hari", price: "21.000" },
        { duration: "3 Hari", price: "40.000" },
        { duration: "7 Hari", price: "65.000" },
        { duration: "1 Bulan", price: "124.000" }
      ]},
      { type: "Sharing 3U", items: [
        { duration: "1 Hari", price: "28.000" },
        { duration: "2 Hari", price: "44.000" },
        { duration: "3 Hari", price: "57.000" },
        { duration: "5 Hari", price: "70.000" },
        { duration: "7 Hari", price: "82.000" },
        { duration: "1 Bulan", price: "163.000" }
      ]},
      { type: "Sharing 2U", items: [
        { duration: "1 Hari", price: "38.000" },
        { duration: "2 Hari", price: "55.000" },
        { duration: "3 Hari", price: "67.000" },
        { duration: "7 Hari", price: "94.000" },
        { duration: "1 Bulan", price: "199.000" }
      ]},
      { type: "Priv", items: [
        { duration: "1 Hari", price: "51.000" },
        { duration: "3 Hari", price: "139.000" },
        { duration: "7 Hari", price: "164.000" },
        { duration: "1 Bulan (Invite)", price: "337.000" },
        { duration: "1 Bulan (Plan Pro)", price: "369.000" }
      ]}
    ]
  },
  {
    id: "blackbox-ai",
    name: "Blackbox AI",
    category: "education",
    startingPrice: "55k",
    logo: "./assets/images/logos/blackbox-ai.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Sharing 3U", items: [
        { duration: "7 Hari", price: "55k" },
        { duration: "1 Bulan", price: "140k" }
      ]}
    ]
  },
  {
    id: "camscanner",
    name: "CamScanner",
    category: "education",
    startingPrice: "15k",
    logo: "./assets/images/logos/camscanner.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Sharing", items: [
        { duration: "1 Bulan", price: "15k" },
        { duration: "1 Tahun", price: "25k" }
      ]},
      { type: "Priv", items: [
        { duration: "1 Bulan", price: "29k" },
        { duration: "1 Tahun", price: "34k" }
      ]}
    ]
  },
  {
    id: "grok-ai",
    name: "Grok AI",
    category: "education",
    startingPrice: "10k",
    logo: "./assets/images/logos/grok-ai.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Priv", items: [
        { duration: "3 Hari", price: "10k" },
        { duration: "7 Hari", price: "16k" }
      ]},
      { type: "Sharing Super Heavy", items: [
        { duration: "1 Bulan (No Gar)", price: "30k" },
        { duration: "1 Bulan (Full Gar)", price: "48k" }
      ]}
    ]
  },
  {
    id: "ilovepdf",
    name: "iLovePDF",
    category: "education",
    startingPrice: "7k",
    logo: "./assets/images/logos/ilovepdf.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Premium", items: [
        { duration: "1 Bulan", price: "7k" },
        { duration: "1 Tahun", price: "19k" }
      ]}
    ]
  },
  {
    id: "leonardo-ai",
    name: "Leonardo AI",
    category: "education",
    startingPrice: "22k",
    logo: "./assets/images/logos/leonardo-ai.png",
    notes: [
      "8.500 credits"
    ],
    variants: [
      { type: "Priv", items: [
        { duration: "1 Bulan", price: "22k" }
      ]}
    ]
  },
  {
    id: "muse-ai",
    name: "Muse AI",
    category: "education",
    startingPrice: "24k",
    logo: "./assets/images/logos/muse-ai.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Private", items: [
        { duration: "1 Bulan", price: "24k" }
      ]}
    ]
  },

  // ==================== EDITING & PHOTO ====================
  {
    id: "canva",
    name: "Canva Pro",
    category: "editing",
    startingPrice: "4k",
    logo: "./assets/images/logos/canva.png",
    notes: [
      "akun buyer",
      "no fee untuk design template"
    ],
    variants: [
      { type: "Pro Plan", items: [
        { duration: "1 bulan", price: "4k" },
        { duration: "2 bulan", price: "6k" },
        { duration: "3 bulan", price: "7k" },
        { duration: "6 bulan", price: "9k" },
        { duration: "12 bulan (Gar 6b)", price: "12k" },
        { duration: "12 bulan (Gar 12b)", price: "15k" }
      ]},
      { type: "Edu Plan Lifetime", items: [
        { duration: "Lifetime (Gar 6b)", price: "13k" },
        { duration: "Lifetime (Gar 12b)", price: "16k" }
      ]}
    ]
  },
  {
    id: "capcut",
    name: "CapCut Pro",
    category: "editing",
    startingPrice: "7k",
    logo: "./assets/images/logos/capcut.png",
    notes: [
      "akun seller",
      "need email buyer"
    ],
    variants: [
      { type: "iOS/Andro Share (2u)", items: [
        { duration: "1 minggu", price: "7k" },
        { duration: "1 bulan", price: "20k" }
      ]},
      { type: "iOS/Andro Private", items: [
        { duration: "1 minggu", price: "11k" },
        { duration: "1 bulan", price: "38k" }
      ]}
    ]
  },
  {
    id: "ibis-paint",
    name: "Ibis Paint X",
    category: "editing",
    startingPrice: "12k",
    logo: "./assets/images/logos/ibis-paint.png",
    notes: [
      "akun seller",
      "support iOS / Android"
    ],
    variants: [
      { type: "Premium (iOS/Android)", items: [
        { duration: "1 Tahun", price: "19k" }
      ]},
      { type: "Andro", items: [
        { duration: "6 Bulan", price: "12k" },
        { duration: "1 Tahun", price: "22k" }
      ]},
      { type: "iOS", items: [
        { duration: "6 Bulan", price: "15k" },
        { duration: "1 Tahun", price: "25k" }
      ]}
    ]
  },
  {
    id: "mojo",
    name: "Mojo Stories",
    category: "editing",
    startingPrice: "25k",
    logo: "./assets/images/logos/mojo.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Sharing", items: [
        { duration: "6 Bulan", price: "25k" }
      ]}
    ]
  },
  {
    id: "dazzcam",
    name: "Dazzcam",
    category: "editing",
    startingPrice: "19k",
    logo: "./assets/images/logos/dazzcam.png",
    notes: [
      "akun seller",
      "need email buyer"
    ],
    variants: [
      { type: "Lifetime", items: [
        { duration: "Lifetime", price: "19k" }
      ]}
    ]
  },
  {
    id: "meitu",
    name: "Meitu VIP",
    category: "editing",
    startingPrice: "7k",
    logo: "./assets/images/logos/meitu.png",
    notes: [
      "akun seller",
      "need email buyer"
    ],
    variants: [
      { type: "Private VIP", items: [
        { duration: "7 Hari", price: "10k" },
        { duration: "14 Hari", price: "14k" }
      ]},
      { type: "Sharing VIP", items: [
        { duration: "7 Hari", price: "7k" },
        { duration: "14 Hari", price: "12k" }
      ]},
      { type: "Priv VIP+", items: [
        { duration: "7 Hari", price: "11k" },
        { duration: "14 Hari", price: "19k" }
      ]},
      { type: "Sharing VIP+", items: [
        { duration: "7 Hari", price: "9k" },
        { duration: "14 Hari", price: "13k" }
      ]}
    ]
  },
  {
    id: "wink",
    name: "Wink",
    category: "editing",
    startingPrice: "7k",
    logo: "./assets/images/logos/wink.png",
    notes: [
      "akun seller",
      "need email buyer"
    ],
    variants: [
      { type: "Private VIP", items: [
        { duration: "7 Hari", price: "10k" },
        { duration: "14 Hari", price: "14k" }
      ]},
      { type: "Sharing VIP", items: [
        { duration: "7 Hari", price: "7k" },
        { duration: "14 Hari", price: "10k" }
      ]},
      { type: "Priv VIP+", items: [
        { duration: "7 Hari", price: "11k" },
        { duration: "14 Hari", price: "15k" }
      ]},
      { type: "Sharing VIP+", items: [
        { duration: "7 Hari", price: "9k" },
        { duration: "14 Hari", price: "12k" }
      ]}
    ]
  },
  {
    id: "picsart",
    name: "PicsArt",
    category: "editing",
    startingPrice: "7k",
    logo: "./assets/images/logos/picsart.png",
    notes: [
      "akun dari seller",
      "support ios dan andro"
    ],
    variants: [
      { type: "Sharing", items: [
        { duration: "7 Hari", price: "7k" },
        { duration: "1 Bulan", price: "13k" }
      ]},
      { type: "Priv", items: [
        { duration: "7 Hari", price: "15k" },
        { duration: "1 Bulan", price: "21k" }
      ]}
    ]
  },
  {
    id: "alight-motion",
    name: "Alight Motion",
    category: "editing",
    startingPrice: "5k",
    logo: "./assets/images/logos/alight-motion.png",
    notes: [
      "akun seller",
      "login via google/link",
      "need email buyer"
    ],
    variants: [
      { type: "Sharing", items: [
        { duration: "1 Bulan", price: "5k" },
        { duration: "1 Tahun", price: "15k" }
      ]},
      { type: "Priv", items: [
        { duration: "1 Bulan", price: "8k" },
        { duration: "1 Tahun", price: "18k" }
      ]}
    ]
  },
  {
    id: "vsco",
    name: "VSCO",
    category: "editing",
    startingPrice: "4k",
    logo: "./assets/images/logos/vsco.png",
    notes: [
      "akun seller",
      "need email buyer"
    ],
    variants: [
      { type: "Plan Plus Andro", items: [
        { duration: "1 Bulan", price: "4k" },
        { duration: "3 Bulan", price: "6k" },
        { duration: "6 Bulan", price: "8k" },
        { duration: "1 Tahun", price: "15k" }
      ]},
      { type: "Plan Pro (iOS)", items: [
        { duration: "6 Bulan", price: "15k" },
        { duration: "1 Tahun", price: "20k" }
      ]}
    ]
  },
  {
    id: "oldroll",
    name: "OldRoll",
    category: "editing",
    startingPrice: "15k",
    logo: "./assets/images/logos/oldroll.png",
    notes: [
      "akun seller",
      "need email buyer"
    ],
    variants: [
      { type: "Andro", items: [
        { duration: "Lifetime", price: "15k" }
      ]}
    ]
  },
  {
    id: "polar",
    name: "Polarr",
    category: "editing",
    startingPrice: "10k",
    logo: "./assets/images/logos/polar.png",
    notes: [
      "akun seller",
      "need email buyer"
    ],
    variants: [
      { type: "Premium", items: [
        { duration: "6 Bulan", price: "10k" },
        { duration: "1 Tahun", price: "16k" }
      ]}
    ]
  },
  {
    id: "beautyplus",
    name: "BeautyPlus",
    category: "editing",
    startingPrice: "20k",
    logo: "./assets/images/logos/beautyplus.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Premium", items: [
        { duration: "1 Bulan", price: "20k" }
      ]}
    ]
  },
  {
    id: "epic",
    name: "EPIC",
    category: "editing",
    startingPrice: "20k",
    logo: "./assets/images/logos/epic.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Premium", items: [
        { duration: "6 Bulan", price: "20k" }
      ]}
    ]
  },
  {
    id: "faceapp",
    name: "FaceApp",
    category: "editing",
    startingPrice: "19k",
    logo: "./assets/images/logos/faceapp.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Premium", items: [
        { duration: "6 Bulan", price: "19k" }
      ]}
    ]
  },
  {
    id: "fomz",
    name: "Fomz",
    category: "editing",
    startingPrice: "18k",
    logo: "./assets/images/logos/fomz.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Premium", items: [
        { duration: "6 Bulan", price: "18k" }
      ]}
    ]
  },
  {
    id: "ifake",
    name: "iFake",
    category: "editing",
    startingPrice: "19k",
    logo: "./assets/images/logos/ifake.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Premium", items: [
        { duration: "6 Bulan", price: "19k" }
      ]}
    ]
  },
  {
    id: "inshot",
    name: "InShot",
    category: "editing",
    startingPrice: "21k",
    logo: "./assets/images/logos/inshot.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Premium", items: [
        { duration: "6 Bulan", price: "21k" }
      ]}
    ]
  },
  {
    id: "koloro",
    name: "Koloro",
    category: "editing",
    startingPrice: "18k",
    logo: "./assets/images/logos/koloro.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Premium", items: [
        { duration: "6 Bulan", price: "18k" }
      ]}
    ]
  },
  {
    id: "loficam",
    name: "LofiCam",
    category: "editing",
    startingPrice: "18k",
    logo: "./assets/images/logos/loficam.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Premium", items: [
        { duration: "6 Bulan", price: "18k" }
      ]}
    ]
  },
  {
    id: "lightroom",
    name: "Lightroom",
    category: "editing",
    startingPrice: "16k",
    logo: "./assets/images/logos/lightroom.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Premium", items: [
        { duration: "6 Bulan", price: "16k" },
        { duration: "1 Tahun", price: "21k" }
      ]}
    ]
  },
  {
    id: "photoroom",
    name: "Photoroom",
    category: "editing",
    startingPrice: "19k",
    logo: "./assets/images/logos/photoroom.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Premium", items: [
        { duration: "6 Bulan", price: "19k" }
      ]}
    ]
  },
  {
    id: "picma",
    name: "PicMa",
    category: "editing",
    startingPrice: "20k",
    logo: "./assets/images/logos/picma.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Premium", items: [
        { duration: "6 Bulan", price: "20k" }
      ]}
    ]
  },
  {
    id: "proccd",
    name: "ProCCD",
    category: "editing",
    startingPrice: "17k",
    logo: "./assets/images/logos/proccd.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Premium", items: [
        { duration: "6 Bulan", price: "17k" }
      ]}
    ]
  },
  {
    id: "procreate",
    name: "Procreate Pocket",
    category: "editing",
    startingPrice: "19k",
    logo: "./assets/images/logos/procreate.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Pocket", items: [
        { duration: "6 Bulan", price: "19k" }
      ]}
    ]
  },
  {
    id: "remini",
    name: "Remini",
    category: "editing",
    startingPrice: "7k",
    logo: "./assets/images/logos/remini.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Andro APK", items: [
        { duration: "7 Hari", price: "8k" },
        { duration: "1 Tahun", price: "30k" }
      ]},
      { type: "Web Sharing", items: [
        { duration: "7 Hari", price: "7k" },
        { duration: "1 Bulan", price: "14k" }
      ]},
      { type: "Web Private", items: [
        { duration: "1 Bulan", price: "20k" }
      ]}
    ]
  },
  {
    id: "scrl",
    name: "SCRL",
    category: "editing",
    startingPrice: "18k",
    logo: "./assets/images/logos/scrl.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Premium", items: [
        { duration: "1 Bulan", price: "18k" }
      ]}
    ]
  },
  {
    id: "tezza",
    name: "Tezza",
    category: "editing",
    startingPrice: "17k",
    logo: "./assets/images/logos/tezza.png",
    notes: [
      "akun seller"
    ],
    variants: [
      { type: "Premium", items: [
        { duration: "1 Bulan", price: "17k" }
      ]}
    ]
  },
  {
    id: "winkit",
    name: "Winkit",
    category: "editing",
    startingPrice: "5k",
    logo: "./assets/images/logos/winkit.png",
    notes: [
      "acc buyer"
    ],
    variants: [
      { type: "Premium", items: [
        { duration: "4 Hari", price: "5k" }
      ]}
    ]
  },

  // ==================== ANOTHER APPLICATION ====================
  {
    id: "getcontact",
    name: "Getcontact Premium",
    category: "others",
    startingPrice: "18k",
    logo: "./assets/images/logos/getcontact.png",
    notes: [
      "aktivasi/ppj",
      "no wa = no gtc",
      "garansi 25-30 day"
    ],
    variants: [
      { type: "Premium", items: [
        { duration: "1 Bulan", price: "18k" }
      ]}
    ]
  },
  {
    id: "vpn-custom",
    name: "VPN Premium",
    category: "others",
    startingPrice: "15k",
    logo: "./assets/images/logos/vpn-custom.svg",
    notes: [
      "tanya stok ke admin sebelum order"
    ],
    variants: [
      { type: "Sharing Express", items: [
        { duration: "1 Bulan", price: "15k" }
      ]},
      { type: "Sharing Nord", items: [
        { duration: "1 Bulan", price: "30k" },
        { duration: "1 Tahun", price: "36k" }
      ]},
      { type: "Sharing HMA", items: [
        { duration: "1 Bulan", price: "16k" }
      ]},
      { type: "Sharing Surfshark", items: [
        { duration: "2 Bulan", price: "18k" }
      ]},
      { type: "Sharing Windscribe", items: [
        { duration: "1 Bulan", price: "21k" }
      ]},
      { type: "Priv HMA", items: [
        { duration: "1 Bulan", price: "26k" }
      ]}
    ]
  },
  {
    id: "game-custom",
    name: "Game Top Up & Pass",
    category: "others",
    startingPrice: "Chat Admin",
    logo: "./assets/images/logos/game-custom.svg",
    notes: [
      "tanya pl ke admin"
    ],
    variants: [
      { type: "Request Admin", items: [
        { duration: "Custom Item", price: "Tanya Admin" }
      ]}
    ]
  }
];

// Bukti Transaksi Asli (Proof) - Thumbnail Kompak dengan Nama & Waktu (Terurut Tanggal & Waktu)
const PROOF_ITEMS = [
  {
    id: 1,
    title: "Canva Lifetime",
    time: "07 Sep 2026 • 08:48 WIB",
    image: "./assets/images/proof/testi2.png"
  },
  {
    id: 2,
    title: "Meitu VIP+",
    time: "07 Sep 2026 • 21:13 WIB",
    image: "./assets/images/proof/testi3.png"
  },
  {
    id: 3,
    title: "Netflix Premium",
    time: "07 Sep 2026 • 21:21 WIB",
    image: "./assets/images/proof/testi1.png"
  },
  {
    id: 4,
    title: "YouTube Premium",
    time: "09 Sep 2026 • 09:38 WIB",
    image: "./assets/images/proof/testi4.png"
  },
  {
    id: 5,
    title: "Netflix",
    time: "02 Okt 2026 • 20:01 WIB",
    image: "./assets/images/proof/Testi5.jpg"
  },
  {
    id: 6,
    title: "Netflix",
    time: "02 Okt 2026 • 20:09 WIB",
    image: "./assets/images/proof/Netflix 2 okt.jpg"
  },
  {
    id: 7,
    title: "Netflix",
    time: "02 Okt 2026 • 20:15 WIB",
    image: "./assets/images/proof/Testi 6.jpg"
  },
  {
    id: 8,
    title: "Netflix",
    time: "02 Okt 2026 • 20:19 WIB",
    image: "./assets/images/proof/Netflix 2 okt 2.jpg"
  },
  {
    id: 9,
    title: "Netflix",
    time: "03 Okt 2026 • 08:33 WIB",
    image: "./assets/images/proof/Testi7.jpg"
  },
  {
    id: 10,
    title: "Cek Turnitin",
    time: "13 Okt 2026 • 10:01 WIB",
    image: "./assets/images/proof/Cek turnitin 13 okt.jpg"
  },
  {
    id: 11,
    title: "CapCut Pro",
    time: "13 Okt 2026 • 10:11 WIB",
    image: "./assets/images/proof/Capcut 13 okt.jpg"
  },
  {
    id: 12,
    title: "Cek Turnitin",
    time: "14 Okt 2026 • 09:20 WIB",
    image: "./assets/images/proof/Cek turnitin 14 okt.jpg"
  },
  {
    id: 13,
    title: "Meitu VIP+",
    time: "14 Okt 2026 • 11:02 WIB",
    image: "./assets/images/proof/Meitu 14 okt.jpg"
  },
  {
    id: 14,
    title: "Canva Pro",
    time: "14 Okt 2026 • 11:56 WIB",
    image: "./assets/images/proof/Camva 14 okt.jpg"
  },
  {
    id: 15,
    title: "CapCut Pro",
    time: "14 Okt 2026 • 12:18 WIB",
    image: "./assets/images/proof/Capcut 14 okt.jpg"
  },
  {
    id: 16,
    title: "Joki Edit Video",
    time: "14 Okt 2026 • 14:30 WIB",
    image: "./assets/images/proof/Joki edit video 14 okt.jpg"
  },
  {
    id: 17,
    title: "Cek Turnitin",
    time: "16 Okt 2026 • 09:47 WIB",
    image: "./assets/images/proof/Turnitin 12 nov 2.jpg"
  },
  {
    id: 18,
    title: "Cek Turnitin",
    time: "16 Okt 2026 • 10:05 WIB",
    image: "./assets/images/proof/Tyrnitin 16 okt.jpg"
  },
  {
    id: 19,
    title: "CapCut Pro",
    time: "20 Okt 2026 • 16:24 WIB",
    image: "./assets/images/proof/Capcut 20 okt.jpg"
  },
  {
    id: 20,
    title: "Netflix",
    time: "26 Okt 2026 • 12:46 WIB",
    image: "./assets/images/proof/Netflix 26 okt.jpg"
  },
  {
    id: 21,
    title: "Netflix",
    time: "31 Okt 2026 • 10:38 WIB",
    image: "./assets/images/proof/Netflix 31 okt 2.jpg"
  },
  {
    id: 22,
    title: "Netflix",
    time: "31 Okt 2026 • 11:41 WIB",
    image: "./assets/images/proof/Netflix 31 okt.jpg"
  },
  {
    id: 23,
    title: "Netflix",
    time: "01 Nov 2026 • 20:03 WIB",
    image: "./assets/images/proof/Netflix 1 nov.jpg"
  },
  {
    id: 24,
    title: "Netflix",
    time: "12 Nov 2026 • 11:26 WIB",
    image: "./assets/images/proof/Netflix 12 nov.jpg"
  },
  {
    id: 25,
    title: "Cek Turnitin",
    time: "12 Nov 2026 • 13:25 WIB",
    image: "./assets/images/proof/Cek Turnitin 12 nov.jpg"
  },
  {
    id: 26,
    title: "Cek Turnitin",
    time: "12 Nov 2026 • 22:12 WIB",
    image: "./assets/images/proof/Turnitin 12 nov.jpg"
  },
  {
    id: 27,
    title: "Cek Turnitin",
    time: "13 Nov 2026 • 10:53 WIB",
    image: "./assets/images/proof/Turnitin 13 nov.jpg"
  },
  {
    id: 28,
    title: "WeTV",
    time: "14 Nov 2026 • 17:15 WIB",
    image: "./assets/images/proof/Wetv 14 nov.jpg"
  },
  {
    id: 29,
    title: "Vidio",
    time: "18 Nov 2026 • 15:12 WIB",
    image: "./assets/images/proof/Vidio 18 nov.jpg"
  }
];
