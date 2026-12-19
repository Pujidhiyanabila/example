import React, { useEffect, useMemo, useState } from "react";

const categories = [
  { id: "wo", name: "Wedding organizer", short: "WO", icon: "✳", color: "lilac" },
  { id: "prewed", name: "Prewedding", short: "Prewed", icon: "◉", color: "peach" },
  { id: "mua", name: "Makeup artist", short: "MUA", icon: "✿", color: "pink" },
  { id: "catering", name: "Catering", short: "Catering", icon: "⌂", color: "yellow" },
  { id: "baju", name: "Baju pengantin", short: "Baju", icon: "♧", color: "sage" },
  { id: "gedung", name: "Gedung", short: "Gedung", icon: "▥", color: "blue" },
  { id: "undangan", name: "Undangan", short: "Undangan", icon: "✉", color: "pink" },
  { id: "souvenir", name: "Souvenir", short: "Souvenir", icon: "◇", color: "yellow" },
  { id: "band", name: "Band", short: "Band", icon: "♫", color: "lilac" },
  { id: "mc", name: "Master of ceremony", short: "MC", icon: "◖", color: "blue" },
  { id: "tari", name: "Tari & hiburan", short: "Tari", icon: "❋", color: "sage" },
  { id: "tabungan", name: "Tabungan", short: "Tabungan", icon: "↗", color: "green" },
];

const preweddingPackageNames = ["Paket 1", "Paket 2", "Paket 3"];
const preweddingShootLocations = ["Indoor", "Outdoor", "Indoor & Outdoor"];
const muaEventCoverages = ["Akad", "Resepsi", "Akad & Resepsi", "Akad, Resepsi & Keluarga"];
const vendorColumnWidthsStorageKey = "rona-wedding-vendor-column-widths";
const vendorColumnMinWidth = 180;
const muaDefaultEventCoverageByPackage = {
  "Paket 1": "Akad",
  "Paket 2": "Akad & Resepsi",
  "Paket 3": "Akad, Resepsi & Keluarga",
};

const preweddingVendors = [
  {
    id: "anda-visual",
    name: "Anda Visual",
    packages: [
      { id: "paket-1", name: "Paket 1", price: 1500000, details: ["2 konsep / wardrobe", "1 frame + foto 20R Plus", "1 frame + foto 10R Plus", "Semua file dalam flashdisk"] },
      { id: "paket-2", name: "Paket 2", price: 2500000, details: ["Maksimal 4 konsep / wardrobe", "3 frame + foto 20R Plus", "Semua file dalam flashdisk"] },
      { id: "paket-3", name: "Paket 3", price: 4000000, details: ["Maksimal 4 konsep / wardrobe", "3 frame + foto 20R Plus", "Cinema trailer 1 menit", "Cinema prewedding 3–5 menit", "Semua file dalam flashdisk"] },
    ],
  },
  {
    id: "92-photography",
    name: "92 Photography",
    packages: [
      { id: "paket-1", name: "Paket 1", price: 1300000, details: ["1 konsep / wardrobe, 1 lokasi", "2 kru", "1 frame + foto 20RS", "2 frame + foto 5R"] },
      { id: "paket-2", name: "Paket 2", price: 2400000, details: ["2 konsep / wardrobe, 2 lokasi", "2 kru", "2 frame + foto 20RS", "3 frame + foto 5R", "2 foto 10R"] },
      { id: "paket-3", name: "Paket 3", price: 5500000, details: ["3 konsep / wardrobe, 2 lokasi", "2–4 kru", "2 frame + foto 20RS", "3 frame + foto 5R", "2 foto 10R", "Video cinema durasi 1 lagu"] },
    ],
  },
  {
    id: "lomo-photography",
    name: "Lomo Photography",
    packages: [
      { id: "paket-1", name: "Paket 1", price: 1800000, details: ["Pemotretan indoor di studio Lomo", "1 frame + foto 20RW", "2 frame + foto 10RW", "10 file edit", "Semua file"] },
      { id: "paket-2", name: "Paket 2", price: 4000000, details: ["2 konsep indoor & outdoor", "2 frame + foto 20RW", "2 frame + foto 10RW", "Video cinema 1 menit", "15 file edit", "Semua file dalam flashdisk 16GB"] },
    ],
  },
  {
    id: "padang-photography",
    name: "Padang Photography",
    packages: [
      { id: "paket-1", name: "Paket 1", price: 2500000, details: ["2 konsep / wardrobe, 2 lokasi", "1 frame + foto 20RP", "1 frame + foto 10RP", "20 file edit", "Semua file via Google Drive"] },
      { id: "paket-2", name: "Paket 2", price: 4000000, details: ["3 konsep / wardrobe, 3 lokasi", "1 frame + foto 20RP", "2 foto 10RP", "Album magazine 10 lembar", "30 file edit", "Semua file via Google Drive"] },
      { id: "paket-3", name: "Paket 3", price: 5000000, details: ["3 konsep / wardrobe, 3 lokasi", "2 frame + foto 20RP", "5 foto 10RP", "Video cinema", "100 file edit", "Semua file via Google Drive"] },
    ],
  },
];

const preweddingItems = preweddingVendors.flatMap((vendor) =>
  vendor.packages.map((packageItem) => ({
    id: `prewed-${vendor.id}-${packageItem.id}`,
    category: "prewed",
    vendorId: vendor.id,
    packageName: packageItem.name,
    name: vendor.name,
    service: packageItem.details.join(" · "),
    price: packageItem.price,
    details: {
      venues: [],
      sections: [{ title: packageItem.name, items: packageItem.details }],
      notes: [],
      instagram: "",
    },
  })),
);

const initialItems = [
  {
    id: "wo-bintang",
    category: "wo",
    name: "Bintang Pesta",
    sortOrder: 4,
    service: "Paket pelaminan · gedung · catering 500 porsi · dokumentasi · busana · hiburan",
    price: 75000000,
    details: {
      venues: [
        "Gedung Rang Kayo Basa",
        "Asrama Haji",
        "Baiturahmah",
        "UIN",
        "UBH",
        "Korem",
        "Taruko",
        "Daima Garden Hotel",
      ],
      sections: [
        {
          title: "Pelaminan",
          items: [
            "Pelaminan maksimal 10 meter",
            "Dekorasi taman pelaminan",
            "Pergola dan dekorasi dalam gedung",
            "Dekorasi meja buffet",
          ],
        },
        {
          title: "Catering",
          items: [
            "500 porsi nasi putih",
            "2 pilihan protein: daging dan ayam",
            "Pilihan daging: rendang, pangek padeh daging, dendeng lambok, gulai kurma, atau gulai merah",
            "Pilihan ayam: ayam bakar, pedas manis, bumbu, kecap, sau padang, atau kota gadang",
            "Sayur: gado-gado, capcay, atau gulai Kapau",
            "Samba lado, kerupuk, minuman dingin, dan aneka buah",
          ],
        },
        {
          title: "Dokumentasi",
          items: [
            "Fotografer dan videografer",
            "1 foto ukuran 20R dengan frame",
            "150 lembar foto 4R",
            "2 lembar foto 10R",
            "2 lembar kolase",
            "1 album",
          ],
        },
        {
          title: "Wardrobe",
          items: [
            "1 pasang baju nikah / baju Koto Gadang",
            "1 pasang baju anak daro",
            "Baju demang",
            "Baju pagar ayu",
          ],
        },
        {
          title: "Make Up",
          items: [
            "1 kali makeup dan retouch",
            "Pilihan MUA: Fahmi Makeup, Inggrid Natasya, Rani House, Quinsha Makeup, Lany Pratiwi, Rinni Aldtyora, atau Mini Aldtyora",
          ],
        },
        {
          title: "Entertainment",
          items: ["Orgen", "Tari", "MC"],
        },
        {
          title: "Perlengkapan",
          items: [
            "2 kotak ampau",
            "1 set tabia rumah",
            "Marawa",
          ],
        },
        { title: "Bonus", items: ["Jasa wedding organizer", "Undangan digital"] },
      ],
      instagram: "https://www.instagram.com/bintang_pestapadang/",
    },
  },
  {
    id: "wo-awe",
    category: "wo",
    name: "Awe Pelaminan",
    sortOrder: 1,
    service: "Pelaminan · catering 500 porsi · dokumentasi · busana · makeup · musik",
    price: 65000000,
    details: {
      venues: ["Sewa gedung sendiri (Rp19.000.000; terpisah dari harga paket)"],
      sections: [
        { title: "Pelaminan", items: ["Pelaminan gedung", "Dekorasi lengkap"] },
        { title: "Catering", items: ["500 porsi dengan 2 protein", "200 porsi soto", "100 porsi sarapan pagi", "Teh dan kopi"] },
        { title: "Dokumentasi", items: ["Fotografer dan video", "92 Photography, Wede Photography, atau Andavisual"] },
        { title: "Wardrobe", items: ["2 pasang baju pengantin", "4 baju penanti tamu", "4 baju demang"] },
        { title: "Make Up", items: ["1 kali makeup dan retouch", "Henna", "Makeup untuk 2 anggota keluarga", "MUA Welly Makeup"] },
        { title: "Entertainment", items: ["Musik", "MC"] },
        { title: "Bonus", items: ["Jasa wedding organizer"] },
      ],
      notes: ["Sewa gedung tercantum Rp19.000.000 dan tertulis terpisah dari harga paket.", "Catering juga mencantumkan Rp33.000 per porsi untuk 2 protein."],
      instagram: "https://www.instagram.com/awe_pelaminan/",
    },
  },
  {
    id: "wo-humaira",
    category: "wo",
    name: "Humaira Pelaminan",
    sortOrder: 2,
    service: "Pelaminan 14–15 meter · catering 500 porsi · dokumentasi · busana · hiburan",
    price: 69500000,
    details: {
      venues: ["Gedung PJKA / Pusako Bundo"],
      sections: [
        { title: "Pelaminan", items: ["Pelaminan 14–15 meter", "Dekorasi VIP dan lobby", "Gazebo 4 × 4", "Photobooth", "Dekorasi box dulang dan standing flower"] },
        { title: "Catering", items: ["500 porsi dengan 2 protein"] },
        { title: "Dokumentasi", items: ["Fotografer dan videografer"] },
        { title: "Wardrobe", items: ["1 pasang baju resepsi", "2 stel baju demang", "4 baju penanti tamu"] },
        { title: "Entertainment", items: ["Musik", "3 tari", "MC"] },
        { title: "Perlengkapan", items: ["15 meja bulat dan alas", "200 kursi dan sarung", "1 set taman dan palam", "2 meja penanti tamu dan alas", "Karpet permadani panggung", "Kain table warna emas", "Untaian kristal", "3 blower (kipas)", "5 lampu part 1 set", "2 rengkiang", "2 kotak ampau"] },
      ],
      notes: ["Tambahan 1 pasang baju tercantum Rp2.500.000.", "Pilihan gedung dan rincian fasilitas sebaiknya dikonfirmasi kembali kepada vendor."],
      instagram: "https://www.instagram.com/humairapelaminan/",
    },
  },
  {
    id: "wo-minang",
    category: "wo",
    name: "Minang Organizer",
    sortOrder: 3,
    service: "Pelaminan · dekorasi · catering 500 porsi · dokumentasi · busana · hiburan",
    price: 75000000,
    details: {
      venues: ["Gedung UIN", "Gedung Rang Kayo Basa", "Gedung Korem"],
      sections: [
        { title: "Pelaminan", items: ["Pelaminan", "Dekorasi", "Pakaian", "Lighting", "Full bunga", "Lantai mika dan sintetis"] },
        { title: "Catering", items: ["Catering 500 porsi", "2 protein dan 4 menu utama"] },
        { title: "Dokumentasi", items: ["Fotografer dan videografer", "Soft file, cetak, dan frame"] },
        { title: "Wardrobe", items: ["Baju pengantin pilihan beserta aksesoris", "Baju demang untuk keluarga"] },
        { title: "Make Up", items: ["Makeup dan henna pengantin oleh MUA profesional", "Makeup keluarga", "Aisyah Harpani — Rp3.000.000", "Inggrid Natasha, Lanny Pertiwi, Randita Laras, Rina Yusra, Nina Rischa, Nikemakeupart, atau Sevina Makeup — Rp2.500.000", "Mia Putri — Rp2.000.000", "Fanny Citra — Rp3.000.000"] },
        { title: "Entertainment", items: ["MC akad dan resepsi", "Tari dan sanggar", "Live music akustik"] },
        { title: "Bonus", items: ["Tenda untuk di rumah", "Dekorasi rumah dan kamar", "Alat masak, piring, dan lainnya"] },
      ],
      notes: ["PDF mencantumkan tambahan Rp25.000.000 pada bagian pelaminan; belum dimasukkan ke harga paket karena keterangannya tidak menjelaskan rincian tambahan tersebut."],
      instagram: "https://www.instagram.com/minang.organizer/",
    },
  },
  {
    id: "wo-pesona",
    category: "wo",
    name: "Pesona Wedding",
    sortOrder: 5,
    service: "Pelaminan · catering 500 porsi · cinematic · busana · makeup · hiburan",
    price: 85000000,
    details: {
      venues: ["Gedung Rohana Kudus", "Gedung Adzkia", "Gedung Taruko"],
      sections: [
        { title: "Pelaminan & dekorasi", items: ["Pelaminan 10 meter", "Dekorasi gazebo dan wedding gate", "Dekorasi taman dan lorong", "Dekorasi akad dan photobooth"] },
        { title: "Catering", items: ["500 nasi", "500 olahan daging, ayam, atau ikan (2 protein)", "500 sayur dan sambalado", "Air mineral, buah, tisu, dan serbet", "Petugas, dekorasi meja buffet, dan peralatan makan"] },
        { title: "Dokumentasi", items: ["1 foto 20R dengan frame", "150 lembar foto 4R", "2 lembar foto 10R", "1 album, semua file, dan 2 kru", "Wedding teaser 1 menit", "Video cinematic 4–5 menit"] },
        { title: "Wardrobe", items: ["1 pasang baju akad", "1 pasang baju resepsi", "2 stel kebaya mama", "2 stel jas papa", "Maksimal 8 baju demang", "4 baju pagar ayu"] },
        { title: "Make Up", items: ["1 kali makeup dan retouch", "Henna tangan, kaki, dan kuku palsu", "Pilihan vendor: Lany Pertiwi, Nina Rizcha, Yaya Oksel, Incess Makeup, Ayu Makeup, atau Suci Makeup"] },
        { title: "Entertainment", items: ["Orgen", "3 tari pasambahan", "MC one day"] },
        { title: "Perlengkapan", items: ["2 kotak ampau", "Tabia di rumah", "Dekorasi kamar", "Piring dan marawa"] },
        { title: "Bonus", items: ["Jasa wedding organizer", "2 makeup mama dan 2 makeup pagar ayu"] },
      ],
      notes: ["Instagram tidak tercantum pada baris Pesona Wedding di PDF."],
    },
  },
  {
    id: "wo-glory",
    category: "wo",
    name: "Glory Wedding",
    sortOrder: 6,
    service: "Dekorasi · catering · dokumentasi · busana · makeup · hiburan",
    price: 85000000,
    details: {
      venues: [],
      sections: [
        { title: "Pelaminan", items: ["Dekorasi nikah dan photobooth", "Dekorasi jalan dan pergola", "Dekorasi lantai mika", "Dekorasi penanti tamu dan lobby", "Dekorasi taman pelaminan"] },
        { title: "Catering", items: ["500 porsi nasi putih", "Olahan daging, ayam, sayur, sambal lado, kerupuk", "Air mineral dan buah-buahan", "100 porsi lampang tapi", "100 porsi serabi tapai", "Es buah / es pengantin dan pudding"] },
        { title: "Dokumentasi", items: ["1 foto 20R dengan frame", "150 lembar foto 4R", "2 foto 10R dengan frame"] },
        { title: "Wardrobe", items: ["1 pasang baju akad", "1 pasang baju resepsi", "2 stel baju demang orang tua laki-laki", "4 stel baju demang keluarga", "4 baju penanti tamu"] },
        { title: "Make Up", items: ["1 kali makeup dan retouch", "2 makeup mama dan 4 makeup penanti tamu"] },
        { title: "Entertainment", items: ["Orgen", "Tari", "MC", "Bansi nikah"] },
        { title: "Perlengkapan", items: ["Stand flower", "Lighting", "Kotak uang"] },
        { title: "Bonus", items: ["Jasa wedding organizer"] },
      ],
      notes: ["Pilihan gedung tidak tercantum di PDF.", "Jumlah protein catering tidak dirinci pada daftar."],
      instagram: "https://www.instagram.com/glory_weddingday/",
    },
  },
  ...preweddingItems,
  { id: "mua-1", category: "mua", vendorId: "laras-makeup", packageName: "Paket 1", name: "Laras Makeup", service: "Ibu · touch-up", price: 9500000, eventCoverage: "Akad", includesRetouch: true },
  { id: "mua-2", category: "mua", vendorId: "studio-ayu", packageName: "Paket 1", name: "Studio Ayu", service: "Paket makeup", price: 7800000, eventCoverage: "Akad", includesRetouch: true },
  { id: "cat-1", category: "catering", name: "Dapur Rasa", service: "500 pax · 4 menu utama · pondokan", price: 35000000 },
  { id: "dress-1", category: "baju", name: "Atelier Purnama", service: "Sewa kebaya akad & gaun resepsi", price: 12500000 },
  { id: "hall-1", category: "gedung", name: "Pendopo Arunika", service: "Kapasitas 500 orang · termasuk dekor dasar", price: 22000000 },
  { id: "inv-1", category: "undangan", name: "Kertas & Cerita", service: "300 undangan cetak · desain custom", price: 2400000 },
  { id: "sou-1", category: "souvenir", name: "Kado Kecil Studio", service: "500 souvenir · pouch bordir", price: 5000000 },
  { id: "band-1", category: "band", name: "Sunday Morning", service: "Akustik · 3 personel · 2 jam", price: 4500000 },
  { id: "mc-1", category: "mc", name: "Nadia Putri", service: "MC akad & resepsi · bilingual", price: 3000000 },
  { id: "dance-1", category: "tari", name: "Sanggar Sekar", service: "Tari penyambutan · 5 penari", price: 3500000 },
  { id: "save-1", category: "tabungan", name: "Tabungan bersama", service: "Target simpanan awal", price: 25000000 },
];

const starterState = {
  version: 7,
  items: initialItems,
  prewedVendors: preweddingVendors.map(({ id, name }) => ({ id, name })),
  selected: { wo: "wo-bintang", prewed: null, mua: "mua-1", catering: "cat-1", baju: "dress-1", gedung: "hall-1", undangan: "inv-1", souvenir: "sou-1", band: "band-1", mc: "mc-1", tari: null, tabungan: "save-1" },
  budget: 125000000,
  savings: 27500000,
  guests: [],
  tasks: [
    { id: "task-diskusi", title: "Diskusi pilihan vendor", note: "Bahas bareng pasangan", date: "2026-12-20", done: false },
    { id: "task-survei", title: "Survei lokasi gedung", note: "Pendopo Arunika", date: "2026-12-27", done: false },
  ],
  seserahan: [
    { id: "ses-skincare", name: "Skincare", items: [] },
    { id: "ses-bodycare", name: "Bodycare", items: [] },
    { id: "ses-haircare", name: "Haircare", items: [] },
    { id: "ses-toiletries", name: "Toiletries", items: [] },
  ],
  transactions: [
    { id: "tx-1", label: "Setoran awal tabungan", date: "12 Jun 2025", amount: 15000000 },
    { id: "tx-2", label: "Tabungan bulanan", date: "01 Jul 2025", amount: 7500000 },
    { id: "tx-3", label: "Bonus akhir tahun", date: "15 Des 2025", amount: 5000000 },
  ],
};

function normalizeMuaPackageNames(items) {
  const vendorGroups = new Map();
  items.forEach((item, index) => {
    if (item.category !== "mua") return;
    const vendorId = item.vendorId || makeVendorId(item.name);
    if (!vendorId) return;
    const group = vendorGroups.get(vendorId) || [];
    group.push(index);
    vendorGroups.set(vendorId, group);
  });

  const normalizedItems = [...items];
  vendorGroups.forEach((indices, vendorId) => {
    const packageCounts = new Map();
    indices.forEach((index) => {
      const packageName = items[index].packageName;
      if (preweddingPackageNames.includes(packageName)) {
        packageCounts.set(packageName, (packageCounts.get(packageName) || 0) + 1);
      }
    });

    const usedPackages = new Set(
      Array.from(packageCounts)
        .filter(([, count]) => count === 1)
        .map(([packageName]) => packageName),
    );
    indices.forEach((index) => {
      const item = items[index];
      let packageName = item.packageName;
      if (!preweddingPackageNames.includes(packageName) || packageCounts.get(packageName) > 1) {
        packageName = preweddingPackageNames.find((name) => !usedPackages.has(name)) || packageName;
      }
      if (preweddingPackageNames.includes(packageName)) usedPackages.add(packageName);
      normalizedItems[index] = { ...item, vendorId, packageName };
    });
  });

  return normalizedItems;
}

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: "◫" },
  { id: "menu", label: "Menu vendor", icon: "▤" },
  { id: "perbandingan", label: "Perbandingan", icon: "⇄" },
  { id: "undangan-list", label: "List undangan", icon: "✉" },
  { id: "seserahan", label: "List seserahan", icon: "❀" },
  { id: "keuangan", label: "Keuangan", icon: "◉" },
];

function readSavedState() {
  try {
    const saved = localStorage.getItem("rona-wedding-planner");
    if (!saved) return starterState;
    const parsed = JSON.parse(saved);
    if (!parsed || !Array.isArray(parsed.items) || !parsed.selected) return starterState;
    if (parsed.version === starterState.version) {
      return { ...starterState, ...parsed, items: normalizeMuaPackageNames(parsed.items) };
    }
    let items = parsed.items.filter((item) =>
      !["wo-1", "wo-2", "pre-1"].includes(item.id)
      && !["simple-studio", "simple-outdoor"].includes(item.vendorId),
    );
    const selected = { ...starterState.selected, ...parsed.selected };
    if (selected.wo === "wo-1" || selected.wo === "wo-2" || !selected.wo) selected.wo = "wo-bintang";
    if (selected.prewed === "pre-1" || !items.some((item) => item.id === selected.prewed)) selected.prewed = null;
    if (parsed.version == null) {
      const itemIds = new Set(items.map((item) => item.id));
      items = [...items, ...starterState.items.filter((item) => !itemIds.has(item.id))];
    }
    const packagesPerVendor = new Map();
    const muaPackagesPerVendor = new Map();
    items = items.flatMap((item) => {
      if (item.category === "mua") {
        const vendorId = item.vendorId || makeVendorId(item.name);
        if (!vendorId) return [item];
        const usedPackages = muaPackagesPerVendor.get(vendorId) || [];
        if (usedPackages.length >= preweddingPackageNames.length) return [];
        const packageName = preweddingPackageNames.includes(item.packageName) && !usedPackages.includes(item.packageName)
          ? item.packageName
          : preweddingPackageNames.find((name) => !usedPackages.includes(name));
        if (!packageName) return [];
        muaPackagesPerVendor.set(vendorId, [...usedPackages, packageName]);
        const service = item.service || "";
        const serviceLower = service.toLowerCase();
        const mentionsAkad = /\bakad\b/.test(serviceLower);
        const mentionsResepsi = /\bresepsi\b/.test(serviceLower);
        const seededDefaultCoverage = ["mua-1", "mua-2"].includes(item.id)
          ? muaDefaultEventCoverageByPackage[packageName]
          : null;
        const eventCoverage = muaEventCoverages.includes(item.eventCoverage)
          ? item.eventCoverage
          : seededDefaultCoverage || (mentionsAkad && mentionsResepsi
            ? "Akad & Resepsi"
            : mentionsAkad
              ? "Akad"
              : mentionsResepsi
                ? "Resepsi"
                : item.eventCoverage || "");
        return [{
          ...item,
          vendorId,
          packageName,
          eventCoverage,
          includesRetouch: typeof item.includesRetouch === "boolean"
            ? item.includesRetouch
            : /retouch|touch-up/i.test(service),
        }];
      }
      if (item.category !== "prewed") return [item];
      const vendorId = item.vendorId || makeVendorId(item.name);
      if (!vendorId) return [item];
      const usedPackages = packagesPerVendor.get(vendorId) || [];
      if (usedPackages.length >= preweddingPackageNames.length) return [];
      const packageName = preweddingPackageNames.includes(item.packageName) && !usedPackages.includes(item.packageName)
        ? item.packageName
        : preweddingPackageNames.find((name) => !usedPackages.includes(name));
      if (!packageName) return [];
      packagesPerVendor.set(vendorId, [...usedPackages, packageName]);
      const sections = item.details?.sections?.map((section, index) => ({
        ...section,
        title: index === 0 ? packageName : section.title,
      }));
      return [{
        ...item,
        vendorId,
        packageName,
        service: item.service || "",
        details: item.details
          ? { ...item.details, sections: sections || [] }
          : { venues: [], sections: [{ title: packageName, items: item.service ? [item.service] : [] }], notes: [], instagram: "" },
      }];
    });
    const prewedVendorsById = new Map();
    if (Array.isArray(parsed.prewedVendors)) {
      parsed.prewedVendors.forEach((vendor) => {
        if (vendor.id && vendor.name && !["simple-studio", "simple-outdoor"].includes(vendor.id)) {
          prewedVendorsById.set(vendor.id, vendor);
        }
      });
    }
    items.forEach((item) => {
      if (item.category === "prewed" && item.vendorId && !prewedVendorsById.has(item.vendorId)) {
        prewedVendorsById.set(item.vendorId, { id: item.vendorId, name: item.name });
      }
    });
    const prewedVendors = Array.from(prewedVendorsById.values());
    if (selected.mua && !items.some((item) => item.id === selected.mua)) selected.mua = null;
    return { ...starterState, ...parsed, version: starterState.version, items, prewedVendors, selected };
  } catch {
    return starterState;
  }
}

function formatRupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);
}

function percent(value, total) {
  if (!total) return 0;
  return Math.min(100, Math.round((value / total) * 100));
}

function getMuaServiceLines(item) {
  return (item.service || "")
    .split(/\r?\n| · /)
    .map((line) => line.trim())
    .filter(Boolean)
    .filter((line) => {
      const normalizedLine = line.toLowerCase();
      return normalizedLine !== item.eventCoverage?.toLowerCase()
        && !(item.includesRetouch && /^termasuk retouch$/i.test(line));
    });
}

function makeVendorId(name) {
  return name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function getNextMuaPackageName(items, vendorId, excludedItemId = null) {
  return preweddingPackageNames.find((packageName) =>
    !items.some((item) =>
      item.category === "mua"
      && item.id !== excludedItemId
      && (item.vendorId || makeVendorId(item.name)) === vendorId
      && item.packageName === packageName,
    ),
  );
}

function getMuaVendors(items) {
  const vendorsById = new Map();
  items.filter((item) => item.category === "mua").forEach((item) => {
    const id = item.vendorId || makeVendorId(item.name);
    if (!vendorsById.has(id)) vendorsById.set(id, { id, name: item.name, instagramUrl: "" });
    const vendor = vendorsById.get(id);
    if (!vendor.instagramUrl && item.vendorInstagramUrl) vendor.instagramUrl = item.vendorInstagramUrl;
  });
  return Array.from(vendorsById.values()).sort((first, second) => first.name.localeCompare(second.name, "id"));
}

function getNextPreweddingPackageName(items, vendorId, excludedItemId = null) {
  return preweddingPackageNames.find((packageName) =>
    !items.some((item) =>
      item.category === "prewed"
      && item.id !== excludedItemId
      && item.vendorId === vendorId
      && item.packageName === packageName,
    ),
  );
}

function hasPreviousPackageSlots(vendorItems, packageName) {
  const packageIndex = preweddingPackageNames.indexOf(packageName);
  return preweddingPackageNames.slice(0, packageIndex).every((previousPackage) =>
    vendorItems.some((item) => item.packageName === previousPackage),
  );
}

function getVisiblePackageNames(vendorItemGroups) {
  return preweddingPackageNames.filter((packageName) =>
    vendorItemGroups.some((vendorItems) => hasPreviousPackageSlots(vendorItems, packageName)),
  );
}

function readVendorColumnWidths() {
  try {
    const saved = localStorage.getItem(vendorColumnWidthsStorageKey);
    const parsed = saved ? JSON.parse(saved) : {};
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

function useVendorColumnWidths(categoryId, vendors) {
  const [allWidths, setAllWidths] = useState(readVendorColumnWidths);
  const [drag, setDrag] = useState(null);
  const defaultWidth = Math.max(250, Math.floor((1280 - 110) / Math.max(vendors.length, 1)));
  const categoryWidths = allWidths[categoryId] || {};

  useEffect(() => {
    if (!drag) localStorage.setItem(vendorColumnWidthsStorageKey, JSON.stringify(allWidths));
  }, [allWidths, drag]);

  function getWidth(vendorId) {
    const width = categoryWidths[vendorId];
    return Number.isFinite(width) && width >= vendorColumnMinWidth ? width : defaultWidth;
  }

  function startResize(event, vendorId) {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    setDrag({ vendorId, pointerId: event.pointerId, startX: event.clientX, startWidth: getWidth(vendorId) });
  }

  function moveResize(event) {
    if (!drag || drag.pointerId !== event.pointerId) return;
    const width = Math.max(vendorColumnMinWidth, drag.startWidth + event.clientX - drag.startX);
    setAllWidths((current) => ({
      ...current,
      [categoryId]: { ...(current[categoryId] || {}), [drag.vendorId]: width },
    }));
  }

  function endResize(event) {
    if (drag?.pointerId === event.pointerId) setDrag(null);
  }

  function resizeBy(vendorId, amount) {
    setAllWidths((current) => ({
      ...current,
      [categoryId]: {
        ...(current[categoryId] || {}),
        [vendorId]: Math.max(vendorColumnMinWidth, (current[categoryId]?.[vendorId] || defaultWidth) + amount),
      },
    }));
  }

  function resetWidths() {
    setAllWidths((current) => {
      const next = { ...current };
      delete next[categoryId];
      return next;
    });
  }

  return { getWidth, startResize, moveResize, endResize, resizeBy, resetWidths };
}

function App() {
  const [planner, setPlanner] = useState(readSavedState);
  const [page, setPage] = useState("dashboard");
  const [activeCategory, setActiveCategory] = useState("wo");
  const [showAdd, setShowAdd] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [packageFormVendor, setPackageFormVendor] = useState(null);
  const [presetPackageName, setPresetPackageName] = useState(null);
  const [showPrewedVendorForm, setShowPrewedVendorForm] = useState(false);
  const [editingPrewedVendor, setEditingPrewedVendor] = useState(null);
  const [showMuaVendorForm, setShowMuaVendorForm] = useState(false);
  const [editingMuaVendor, setEditingMuaVendor] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [detailItem, setDetailItem] = useState(null);
  const [toast, setToast] = useState("");

  useEffect(() => {
    localStorage.setItem("rona-wedding-planner", JSON.stringify(planner));
  }, [planner]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(""), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const selectedItems = useMemo(
    () => Object.values(planner.selected).map((id) => planner.items.find((item) => item.id === id)).filter(Boolean),
    [planner.items, planner.selected],
  );
  const vendorSpend = selectedItems.filter((item) => item.category !== "tabungan").reduce((sum, item) => sum + item.price, 0);
  const seserahanItems = (planner.seserahan || []).flatMap((group) => group.items);
  const seserahanSpend = seserahanItems.reduce((sum, item) => sum + (Number(item.price) || 0), 0);
  const seserahanDoneSpend = seserahanItems.filter((item) => item.done).reduce((sum, item) => sum + (Number(item.price) || 0), 0);
  const weddingSpend = vendorSpend + seserahanSpend;
  const completedCategories = categories.filter((category) => planner.selected[category.id]).length;
  const progress = percent(completedCategories, categories.length);
  const selectedForCategory = planner.items.filter((item) => item.category === activeCategory);
  const selectedItemIds = Object.values(planner.selected);

  function updatePlanner(updater) {
    setPlanner((current) => ({ ...current, ...updater(current) }));
  }

  function chooseItem(categoryId, itemId) {
    setPlanner((current) => ({
      ...current,
      selected: { ...current.selected, [categoryId]: current.selected[categoryId] === itemId ? null : itemId },
    }));
    setToast("Pilihan vendor berhasil diperbarui");
  }

  function addItem(categoryId, item) {
    setPlanner((current) => ({ ...current, items: [...current.items, item] }));
    setActiveCategory(categoryId);
    setToast("Pilihan baru berhasil ditambahkan");
  }

  function updateItem(categoryId, item) {
    setPlanner((current) => ({
      ...current,
      items: current.items.map((savedItem) => savedItem.id === item.id ? item : savedItem),
    }));
    setActiveCategory(categoryId);
    setToast("Paket berhasil diperbarui");
  }

  function savePrewedVendor(vendor) {
    const isEditing = Boolean(editingPrewedVendor);
    setPlanner((current) => ({
      ...current,
      prewedVendors: isEditing
        ? current.prewedVendors.map((savedVendor) => savedVendor.id === vendor.id ? vendor : savedVendor)
        : [...current.prewedVendors, vendor],
      items: isEditing
        ? current.items.map((item) => item.vendorId === vendor.id ? { ...item, name: vendor.name } : item)
        : current.items,
    }));
    setEditingPrewedVendor(null);
    setShowPrewedVendorForm(false);
    setToast(isEditing ? "Jasa prewed diperbarui" : "Jasa prewed ditambahkan");
  }

  function saveMuaVendor(vendor) {
    const previousId = editingMuaVendor.id;
    setPlanner((current) => ({
      ...current,
      items: current.items.map((item) =>
        item.category === "mua" && (item.vendorId || makeVendorId(item.name)) === previousId
          ? { ...item, vendorId: vendor.id, name: vendor.name, vendorInstagramUrl: vendor.instagramUrl }
          : item,
      ),
    }));
    setShowMuaVendorForm(false);
    setEditingMuaVendor(null);
    setToast("Jasa MUA diperbarui");
  }

  function deleteItem() {
    if (!deleteTarget) return;
    const item = deleteTarget;
    if (item.isPrewedVendor) {
      setPlanner((current) => {
        const selectedPackage = current.items.find((savedItem) => savedItem.id === current.selected.prewed);
        return {
          ...current,
          prewedVendors: current.prewedVendors.filter((vendor) => vendor.id !== item.id),
          items: current.items.filter((savedItem) => savedItem.vendorId !== item.id),
          selected: selectedPackage?.vendorId === item.id ? { ...current.selected, prewed: null } : current.selected,
        };
      });
      setDeleteTarget(null);
      setToast("Jasa prewed dan semua paketnya dihapus");
      return;
    }
    if (item.isMuaVendor) {
      setPlanner((current) => {
        const selectedPackage = current.items.find((savedItem) => savedItem.id === current.selected.mua);
        const selectedVendorId = selectedPackage?.vendorId || (selectedPackage ? makeVendorId(selectedPackage.name) : null);
        return {
          ...current,
          items: current.items.filter((savedItem) =>
            savedItem.category !== "mua" || (savedItem.vendorId || makeVendorId(savedItem.name)) !== item.id,
          ),
          selected: selectedVendorId === item.id ? { ...current.selected, mua: null } : current.selected,
        };
      });
      setDeleteTarget(null);
      setToast("Jasa MUA dan semua paketnya dihapus");
      return;
    }
    setPlanner((current) => ({
      ...current,
      items: current.items.filter((savedItem) => savedItem.id !== item.id),
      selected: current.selected[item.category] === item.id
        ? { ...current.selected, [item.category]: null }
        : current.selected,
    }));
    setDeleteTarget(null);
    setToast("Paket berhasil dihapus");
  }

  function openAddItem() {
    setEditingItem(null);
    setPackageFormVendor(null);
    setPresetPackageName(null);
    setShowAdd(true);
  }

  function openEditItem(item) {
    setEditingItem(item);
    setPackageFormVendor(item.category === "prewed"
      ? planner.prewedVendors.find((vendor) => vendor.id === item.vendorId)
      : item.category === "mua"
        ? { id: item.vendorId || makeVendorId(item.name), name: item.name }
        : null);
    setPresetPackageName(item.packageName || null);
    setShowAdd(true);
  }

  function openAddPrewedPackage(vendor, packageName) {
    setEditingItem(null);
    setPackageFormVendor(vendor);
    setPresetPackageName(packageName);
    setActiveCategory("prewed");
    setShowAdd(true);
  }

  function openAddMuaPackage(vendor, packageName) {
    setEditingItem(null);
    setPackageFormVendor(vendor);
    setPresetPackageName(packageName);
    setActiveCategory("mua");
    setShowAdd(true);
  }

  function openPrewedVendorForm(vendor = null) {
    setEditingPrewedVendor(vendor);
    setShowPrewedVendorForm(true);
  }

  function closeItemForm() {
    setShowAdd(false);
    setEditingItem(null);
    setPackageFormVendor(null);
    setPresetPackageName(null);
  }

  function closePrewedVendorForm() {
    setShowPrewedVendorForm(false);
    setEditingPrewedVendor(null);
  }

  function openMuaVendorForm(vendor) {
    setEditingMuaVendor(vendor);
    setShowMuaVendorForm(true);
  }

  function closeMuaVendorForm() {
    setShowMuaVendorForm(false);
    setEditingMuaVendor(null);
  }

  const activeNav = navItems.find((item) => item.id === page);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" onClick={(event) => { event.preventDefault(); setPage("dashboard"); }}>
          <span className="brand-mark">r<span>✳</span></span>
          <span className="brand-name">rona<span>your day, your way</span></span>
        </a>

        <div className="side-label">MENU UTAMA</div>
        <nav className="main-nav" aria-label="Menu utama">
          {navItems.map((item) => (
            <button key={item.id} className={`nav-item ${page === item.id ? "active" : ""}`} onClick={() => setPage(item.id)}>
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
              {page === item.id && <span className="nav-dot" />}
            </button>
          ))}
        </nav>

        <div className="side-label category-label">PERSIAPAN</div>
        <button className="nav-item sub-nav" onClick={() => { setPage("menu"); setActiveCategory("wo"); }}>
          <span className="nav-icon">✳</span><span>Vendor & layanan</span>
        </button>
        <button className="nav-item sub-nav" onClick={() => setPage("keuangan")}>
          <span className="nav-icon">♡</span><span>Budget pernikahan</span>
        </button>

        <div className="sidebar-bottom">
          <div className="sidebar-note">
            <div className="note-sparkle">✳</div>
            <strong>Pelan-pelan, semua akan siap.</strong>
            <p>Satu langkah kecil hari ini berarti banyak.</p>
            <button onClick={() => setPage("menu")}>Lanjutkan persiapan <span>→</span></button>
          </div>
          <div className="profile">
            <div className="avatar">D</div>
            <div className="profile-info"><strong>Danil & Puji</strong><span>Wedding planner</span></div>
            <span className="profile-more">···</span>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb"><span>Rona</span><span className="crumb-slash">/</span><strong>{activeNav?.label}</strong></div>
          <div className="topbar-right">
            <span className="wedding-date"><span>♡</span> 14 Februari 2027</span>
            <span className="topbar-divider" />
            <button className="notification-button" aria-label="Notifikasi"><span>♧</span><i /></button>
            <div className="top-avatar">D</div>
          </div>
        </header>

        <div className="page-content">
          {page === "dashboard" && (
            <Dashboard
              progress={progress}
              completed={completedCategories}
              selectedCount={selectedItems.filter((item) => item.category !== "tabungan").length}
              weddingSpend={vendorSpend}
              tasks={planner.tasks || []}
              onAddTask={(task) => updatePlanner((current) => ({ tasks: [...(current.tasks || []), task] }))}
              onToggleTask={(taskId, done) => updatePlanner((current) => ({ tasks: (current.tasks || []).map((task) => task.id === taskId ? { ...task, done } : task) }))}
              onDeleteTask={(taskId) => updatePlanner((current) => ({ tasks: (current.tasks || []).filter((task) => task.id !== taskId) }))}
              budget={planner.budget}
              savings={planner.savings}
              selected={planner.selected}
              items={planner.items}
              onOpenMenu={() => setPage("menu")}
              onOpenFinance={() => setPage("keuangan")}
            />
          )}
          {page === "menu" && (
            <MenuPage
              activeCategory={activeCategory}
              setActiveCategory={setActiveCategory}
              selected={planner.selected}
              items={planner.items}
              prewedVendors={planner.prewedVendors}
              onChoose={chooseItem}
              onDetail={setDetailItem}
              onEdit={openEditItem}
              onDelete={setDeleteTarget}
              onEditPrewedVendor={openPrewedVendorForm}
              onDeletePrewedVendor={(vendor) => setDeleteTarget({ ...vendor, isPrewedVendor: true })}
              onAddPackage={openAddPrewedPackage}
              onAddMuaPackage={openAddMuaPackage}
              onEditMuaVendor={openMuaVendorForm}
              onDeleteMuaVendor={(vendor) => setDeleteTarget({ ...vendor, isMuaVendor: true })}
              onAdd={() => activeCategory === "prewed" ? openPrewedVendorForm() : openAddItem()}
            />
          )}
          {page === "perbandingan" && (
            <ComparePage items={planner.items.filter((item) => item.category !== "tabungan")} selectedIds={selectedItemIds} budget={planner.budget} />
          )}
          {page === "undangan-list" && (
            <GuestListPage
              guests={planner.guests || []}
              onAdd={(newGuests) => updatePlanner((current) => ({ guests: [...(current.guests || []).map(normalizeGuest), ...newGuests] }))}
              onUpdate={(guest) => updatePlanner((current) => ({ guests: (current.guests || []).map((savedGuest) => savedGuest.id === guest.id ? guest : normalizeGuest(savedGuest)) }))}
              onDelete={(guestId) => updatePlanner((current) => ({ guests: (current.guests || []).filter((guest) => guest.id !== guestId) }))}
            />
          )}
          {page === "seserahan" && (
            <SeserahanPage
              groups={planner.seserahan || []}
              onChange={(updater) => updatePlanner((current) => ({ seserahan: updater(current.seserahan || []) }))}
            />
          )}
          {page === "keuangan" && (
            <FinancePage
              budget={planner.budget}
              savings={planner.savings}
              spend={weddingSpend}
              vendorSpend={vendorSpend}
              seserahanSpend={seserahanSpend}
              seserahanDoneSpend={seserahanDoneSpend}
              onOpenSeserahan={() => setPage("seserahan")}
              transactions={planner.transactions}
              onBudgetChange={(budget) => updatePlanner(() => ({ budget }))}
              onAddTransaction={(transaction) => updatePlanner((current) => ({
                savings: current.savings + transaction.amount,
                transactions: [transaction, ...current.transactions],
              }))}
            />
          )}
        </div>
        <footer className="page-footer"><span>Made with <span className="footer-heart">♥</span> for your forever</span><span>RONa WEDDING PLANNER · 2025</span></footer>
      </main>

      {showAdd && <AddItemModal key={editingItem?.id || `new-${activeCategory}-${packageFormVendor?.id || ""}-${presetPackageName || ""}`} category={editingItem?.category || activeCategory} initialItem={editingItem} prewedVendor={packageFormVendor} presetPackageName={presetPackageName} existingItems={planner.items} onClose={closeItemForm} onSave={editingItem ? updateItem : addItem} />}
      {showPrewedVendorForm && <PreweddingVendorModal key={editingPrewedVendor?.id || "new-prewed-vendor"} initialVendor={editingPrewedVendor} existingVendors={planner.prewedVendors} onClose={closePrewedVendorForm} onSave={savePrewedVendor} />}
      {showMuaVendorForm && <MuaVendorModal key={editingMuaVendor?.id || "edit-mua-vendor"} initialVendor={editingMuaVendor} existingVendors={getMuaVendors(planner.items)} onClose={closeMuaVendorForm} onSave={saveMuaVendor} />}
      {detailItem && <VendorDetailModal item={detailItem} onClose={() => setDetailItem(null)} />}
      {deleteTarget && <ConfirmDeleteModal item={deleteTarget} onCancel={() => setDeleteTarget(null)} onConfirm={deleteItem} />}
      {toast && <div className="toast"><span>✓</span>{toast}</div>}
    </div>
  );
}

function PageHeading({ eyebrow, title, description, action }) {
  return (
    <div className="page-heading">
      <div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>
      {action}
    </div>
  );
}

function Dashboard({ progress, completed, selectedCount, weddingSpend, budget, savings, selected, items, tasks, onAddTask, onToggleTask, onDeleteTask, onOpenMenu, onOpenFinance }) {
  const remaining = Math.max(0, budget - weddingSpend);
  const categoryProgress = categories.map((category) => ({
    ...category,
    item: items.find((item) => item.id === selected[category.id]),
  }));
  return (
    <>
      <PageHeading eyebrow="SABTU, 19 DESEMBER 2026" title={<>Danil dan Puji wedding <span className="wave">✳</span></>} description="Sedikit demi sedikit, hari istimewamu makin dekat." />
      <section className="welcome-card">
        <div className="welcome-copy">
          <span className="welcome-kicker"><span /> YOUR BIG DAY IS GETTING CLOSER</span>
          <h2>Hari bahagia kalian,<br /><em>sedang dipersiapkan.</em></h2>
          <p>Semua persiapan terasa lebih ringan kalau ditata bersama. Yuk, lanjutkan satu per satu.</p>
          <button className="button button-light" onClick={onOpenMenu}>Lihat persiapan <span>→</span></button>
        </div>
        <div className="welcome-art" aria-hidden="true">
          <div className="art-sun" /><div className="art-ring ring-one" /><div className="art-ring ring-two" />
          <span className="art-flower flower-one">✳</span><span className="art-flower flower-two">✿</span><span className="art-flower flower-three">✧</span>
          <div className="art-caption">a beautiful beginning <span>♡</span></div>
        </div>
      </section>

      <div className="section-title-row"><div><h2>Ringkasan persiapan</h2><p>Progres kecil menuju hari yang besar.</p></div><span className="updated-note"><span /> Tersimpan otomatis</span></div>

      <section className="stats-grid">
        <article className="stat-card progress-stat">
          <div className="stat-top"><span className="stat-label">Persiapan selesai</span><span className="stat-icon lilac">✳</span></div>
          <div className="stat-value">{progress}<small>%</small></div>
          <div className="stat-sub">{completed} dari {categories.length} kategori sudah dipilih</div>
          <div className="progress-track"><span style={{ width: `${progress}%` }} /></div>
        </article>
        <article className="stat-card">
          <div className="stat-top"><span className="stat-label">Vendor terpilih</span><span className="stat-icon peach">♡</span></div>
          <div className="stat-value">{String(selectedCount).padStart(2, "0")}<small> vendor</small></div>
          <div className="stat-sub">Dari {categories.length - 1} kategori layanan</div>
          <div className="mini-avatars"><span>W</span><span>M</span><span>C</span><span>+{Math.max(0, selectedCount - 3)}</span></div>
        </article>
        <article className="stat-card">
          <div className="stat-top"><span className="stat-label">Anggaran terpakai</span><span className="stat-icon yellow">↗</span></div>
          <div className="stat-value stat-money">{formatRupiah(weddingSpend)}</div>
          <div className="stat-sub">{percent(weddingSpend, budget)}% dari {formatRupiah(budget)}</div>
          <div className="progress-track gold-track"><span style={{ width: `${percent(weddingSpend, budget)}%` }} /></div>
        </article>
        <article className="stat-card">
          <div className="stat-top"><span className="stat-label">Dana tersimpan</span><span className="stat-icon green">⌁</span></div>
          <div className="stat-value stat-money">{formatRupiah(savings)}</div>
          <div className="stat-sub">Sisa anggaran {formatRupiah(remaining)}</div>
          <button className="text-link" onClick={onOpenFinance}>Lihat keuangan <span>→</span></button>
        </article>
      </section>

      <section className="dashboard-lower">
        <div className="panel category-panel">
          <div className="panel-heading"><div><h3>Progres per kategori</h3><p>Pilihan vendor yang sudah kamu tentukan.</p></div><button className="small-link" onClick={onOpenMenu}>Lihat semua <span>→</span></button></div>
          <div className="category-progress-list">
            {categoryProgress.slice(0, 7).map((category) => (
              <div className="category-progress-item" key={category.id}>
                <span className={`category-icon ${category.color}`}>{category.icon}</span>
                <span className="category-progress-name">{category.name}</span>
                <span className={`status-pill ${category.item ? "status-done" : "status-pending"}`}>{category.item ? "Dipilih" : "Belum dipilih"}</span>
                <span className="category-price">{category.item ? formatRupiah(category.item.price) : "—"}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="panel next-panel">
          <NextStepsList tasks={tasks} onAdd={onAddTask} onToggle={onToggleTask} onDelete={onDeleteTask} />
        </div>
      </section>
    </>
  );
}

function MenuPage({ activeCategory, setActiveCategory, selected, items, prewedVendors, onChoose, onDetail, onEdit, onDelete, onEditPrewedVendor, onDeletePrewedVendor, onAddPackage, onAddMuaPackage, onEditMuaVendor, onDeleteMuaVendor, onAdd }) {
  const active = categories.find((category) => category.id === activeCategory);
  const categoryItems = items
    .filter((item) => item.category === activeCategory)
    .sort((first, second) => (first.sortOrder ?? 100) - (second.sortOrder ?? 100));
  const chosen = selected[activeCategory];
  const addLabel = activeCategory === "prewed" ? "Tambah nama jasa" : activeCategory === "mua" ? "Tambah vendor/paket" : "Tambah pilihan";
  return (
    <>
      <PageHeading eyebrow="SUSUN PERSIAPANMU" title="Menu vendor" description="Simpan pilihan vendor, catat layanan, lalu tentukan yang paling cocok." action={<button className="button button-primary" onClick={onAdd}><span>＋</span> {addLabel}</button>} />
      <section className="panel menu-category-panel">
        <div className="panel-heading"><div><h3>Kategori persiapan</h3><p>Pilih kategori untuk melihat dan mengatur vendor.</p></div><span className="category-count">{categories.length} kategori</span></div>
        <div className="category-grid">
          {categories.map((category) => {
            const count = category.id === "prewed"
              ? prewedVendors.length
              : items.filter((item) => item.category === category.id).length;
            return (
              <button key={category.id} className={`category-card ${activeCategory === category.id ? "category-card-active" : ""}`} onClick={() => setActiveCategory(category.id)}>
                <span className={`category-icon ${category.color}`}>{category.icon}</span>
                <span className="category-card-copy"><strong>{category.name}</strong><small>{count} {category.id === "prewed" ? "jasa tersimpan" : "pilihan tersimpan"}</small></span>
                {selected[category.id] && <span className="category-check">✓</span>}
              </button>
            );
          })}
        </div>
      </section>
      <section className="panel vendor-panel">
        <div className="panel-heading vendor-heading"><div className="vendor-title-wrap"><span className={`category-icon large-category-icon ${active?.color}`}>{active?.icon}</span><div><h3>{active?.name}</h3><p>{activeCategory === "prewed" ? "Tambah nama jasa di sini, lalu isi paket dari sel vendor." : activeCategory === "mua" ? "Bandingkan vendor dan maksimal tiga paket makeup per vendor." : "Bandingkan layanan dan pilih vendor favoritmu."}</p></div></div><button className="button button-outline" onClick={onAdd}><span>＋</span> {addLabel}</button></div>
        {activeCategory === "prewed" ? (
          <PreweddingPackageTable
            items={categoryItems}
            vendors={prewedVendors}
            selectedId={chosen}
            onChoose={onChoose}
            onDetail={onDetail}
            onEdit={onEdit}
            onDelete={onDelete}
            onAddPackage={onAddPackage}
            onAddVendor={onAdd}
            onEditVendor={onEditPrewedVendor}
            onDeleteVendor={onDeletePrewedVendor}
          />
        ) : activeCategory === "mua" && categoryItems.length > 0 ? (
          <MuaPackageTable items={categoryItems} selectedId={chosen} onChoose={onChoose} onDetail={onDetail} onEdit={onEdit} onDelete={onDelete} onAddPackage={onAddMuaPackage} onEditVendor={onEditMuaVendor} onDeleteVendor={onDeleteMuaVendor} />
        ) : categoryItems.length === 0 ? (
          <div className="empty-state"><span>✳</span><strong>Belum ada pilihan di sini</strong><p>Tambahkan vendor atau layanan yang sedang kamu pertimbangkan.</p><button className="button button-primary" onClick={onAdd}>＋ Tambah pilihan</button></div>
        ) : activeCategory === "wo" ? (
          <WeddingOrganizerTable items={categoryItems} selectedId={chosen} onChoose={onChoose} onDetail={onDetail} onEdit={onEdit} onDelete={onDelete} />
        ) : (
          <GenericVendorTable items={categoryItems} selectedId={chosen} onChoose={onChoose} onDetail={onDetail} onEdit={onEdit} onDelete={onDelete} />
        )}
      </section>
    </>
  );
}

const woTableColumns = [
  { id: "gedung", label: "Gedung" },
  { id: "pelaminan", label: "Pelaminan" },
  { id: "catering", label: "Catering" },
  { id: "documentation", label: "Dokumentasi" },
  { id: "wardrobe", label: "Wardrobe" },
  { id: "makeup", label: "Make Up" },
  { id: "entertainment", label: "Entertainment" },
  { id: "equipment", label: "Perlengkapan" },
  { id: "bonus", label: "Bonus" },
];

function getWoColumnItems(item, columnId) {
  if (columnId === "gedung") return item.details?.venues || [];
  const sectionTitles = {
    pelaminan: "Pelaminan",
    catering: "Catering",
    documentation: "Dokumentasi",
    wardrobe: "Wardrobe",
    makeup: "Make Up",
    entertainment: "Entertainment",
    equipment: "Perlengkapan",
    bonus: "Bonus",
  };
  return item.details?.sections.find((section) => section.title === sectionTitles[columnId])?.items || [];
}

function WeddingOrganizerTable({ items, selectedId, onChoose, onDetail, onEdit, onDelete }) {
  return (
    <div className="wo-table-wrap" role="region" aria-label="Daftar paket wedding organizer" tabIndex="0">
      <table className="wo-table">
        <thead>
          <tr>
            <th scope="col">Nama</th>
            <th scope="col">Harga</th>
            {woTableColumns.map((column) => <th scope="col" key={column.id}>{column.label}</th>)}
            <th scope="col">Instagram</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => {
            const isChosen = selectedId === item.id;
            return (
              <tr className={isChosen ? "wo-row-selected" : ""} key={item.id}>
                <th scope="row" className="wo-name-cell">
                  <strong>{item.name}</strong>
                  {isChosen && <span className="chosen-label">PILIHANMU</span>}
                  <div className="wo-row-actions">
                    <button className="details-button" onClick={() => onDetail(item)}>Detail paket</button>
                    <button className="edit-button" onClick={() => onEdit(item)}>Edit</button>
                    <button className="delete-button" onClick={() => onDelete(item)}>Hapus</button>
                    <button className={`choose-button ${isChosen ? "chosen-button" : ""}`} onClick={() => onChoose("wo", item.id)}>{isChosen ? "✓ Dipilih" : "Pilih"}</button>
                  </div>
                </th>
                <td className="wo-price-cell">{formatRupiah(item.price)}</td>
                {woTableColumns.map((column) => {
                  const values = getWoColumnItems(item, column.id);
                  return (
                    <td key={column.id}>
                      {values.length > 0 ? (
                        <ul className="wo-table-list">{values.map((value) => <li key={value}>{value}</li>)}</ul>
                      ) : <span className="wo-not-listed">Tidak dicantumkan</span>}
                    </td>
                  );
                })}
                <td>{item.details?.instagram ? <a className="wo-instagram-link" href={item.details.instagram} target="_blank" rel="noreferrer">Buka Instagram ↗</a> : <span className="wo-not-listed">Tidak dicantumkan</span>}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

const serviceListCategories = new Set(["catering", "baju", "gedung", "band", "mc", "tari"]);
const mapsColumnCategories = new Set(["gedung", "baju"]);
const instagramColumnCategories = new Set(["gedung", "baju", "catering", "band", "mc", "tari"]);

function GenericVendorTable({ items, selectedId, onChoose, onDetail, onEdit, onDelete }) {
  const showMapsColumn = items.some((item) => mapsColumnCategories.has(item.category));
  const showInstagramColumn = items.some((item) => instagramColumnCategories.has(item.category));
  return (
    <div className="generic-table-wrap" role="region" aria-label="Daftar vendor" tabIndex="0">
      <table className="generic-table">
        <thead>
          <tr><th scope="col">Nama vendor / pilihan</th><th scope="col">Harga</th><th scope="col">Jasa yang ditawarkan</th>{showMapsColumn && <th scope="col">Google Maps</th>}{showInstagramColumn && <th scope="col">Instagram</th>}<th scope="col">Aksi</th></tr>
        </thead>
        <tbody>
          {items.map((item) => {
            const isChosen = selectedId === item.id;
            const usesServiceList = serviceListCategories.has(item.category);
            const serviceItems = usesServiceList
              ? (item.service || "").split(/\r?\n|\s·\s/).map((service) => service.trim()).filter(Boolean)
              : [];
            return (
              <tr className={isChosen ? "generic-row-selected" : ""} key={item.id}>
                <th scope="row">
                  <strong>{item.name}</strong>
                  {isChosen && <span className="chosen-label">PILIHANMU</span>}
                </th>
                <td className="generic-price-cell">{formatRupiah(item.price)}</td>
                <td>{usesServiceList
                  ? serviceItems.length > 0
                    ? <ul className="generic-service-list">{serviceItems.map((service, index) => <li key={`${service}-${index}`}>{service}</li>)}</ul>
                    : <span className="wo-not-listed">Belum ada detail</span>
                  : item.service || <span className="wo-not-listed">Belum ada detail</span>}</td>
                {showMapsColumn && (
                    <td>{item.mapsUrl
                      ? <a className="maps-button" href={item.mapsUrl} target="_blank" rel="noopener noreferrer" aria-label={`Buka lokasi ${item.name} di Google Maps`}>Buka Maps ↗</a>
                      : <span className="wo-not-listed">Tidak dicantumkan</span>}</td>
                )}
                {showInstagramColumn && (
                    <td>{item.instagramUrl
                      ? <a className="wo-instagram-link" href={item.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label={`Buka Instagram ${item.name}`}>Buka Instagram ↗</a>
                      : <span className="wo-not-listed">Tidak dicantumkan</span>}</td>
                )}
                <td>
                  <div className="generic-actions">
                    <button className="details-button" onClick={() => onDetail(item)}>Detail</button>
                    <button className="edit-button" onClick={() => onEdit(item)}>Edit</button>
                    <button className="delete-button" onClick={() => onDelete(item)}>Hapus</button>
                    <button className={`choose-button ${isChosen ? "chosen-button" : ""}`} onClick={() => onChoose(item.category, item.id)}>{isChosen ? "✓ Dipilih" : "Pilih"}</button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function PreweddingPackageTable({ items, vendors, selectedId, onChoose, onDetail, onEdit, onDelete, onAddPackage, onAddVendor, onEditVendor, onDeleteVendor }) {
  const knownVendorOrder = new Map(preweddingVendors.map((vendor, index) => [vendor.id, index]));
  const sortedVendors = [...vendors].sort((first, second) => {
    const firstOrder = knownVendorOrder.has(first.id) ? knownVendorOrder.get(first.id) : Number.MAX_SAFE_INTEGER;
    const secondOrder = knownVendorOrder.has(second.id) ? knownVendorOrder.get(second.id) : Number.MAX_SAFE_INTEGER;
    return firstOrder - secondOrder || first.name.localeCompare(second.name, "id");
  });
  const vendorPackageGroups = sortedVendors.map((vendor) => items.filter((item) => item.vendorId === vendor.id));
  const visiblePackageNames = getVisiblePackageNames(vendorPackageGroups);
  const columnWidths = useVendorColumnWidths("prewed", sortedVendors);
  const tableWidth = 110 + sortedVendors.reduce((total, vendor) => total + columnWidths.getWidth(vendor.id), 0);

  if (sortedVendors.length === 0) {
    return <div className="empty-state"><span>✳</span><strong>Belum ada nama jasa prewed</strong><p>Tambahkan nama jasa terlebih dahulu, lalu isi paketnya dari tabel.</p><button className="button button-primary" onClick={onAddVendor}>＋ Tambah nama jasa</button></div>;
  }

  return (
    <>
      <div className="vendor-column-toolbar">
        <span>Seret batas kolom vendor untuk mengubah lebarnya.</span>
        <button type="button" className="column-reset-button" onClick={columnWidths.resetWidths}>Reset lebar default</button>
      </div>
      <div className="prewed-table-wrap" role="region" aria-label="Daftar paket prewedding" tabIndex="0">
      <table className="prewed-table" style={{ width: `${tableWidth}px`, minWidth: `${tableWidth}px` }}>
        <colgroup>
          <col style={{ width: "110px" }} />
          {sortedVendors.map((vendor) => <col key={vendor.id} style={{ width: `${columnWidths.getWidth(vendor.id)}px` }} />)}
        </colgroup>
        <thead>
          <tr>
            <th scope="col">Paket</th>
            {sortedVendors.map((vendor) => (
              <th scope="col" key={vendor.id}>
                <strong>{vendor.name}</strong>
                {vendor.instagramUrl && (
                  <a className="vendor-header-instagram" href={vendor.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label={`Buka Instagram ${vendor.name}`}>Instagram ↗</a>
                )}
                <div className="prewed-vendor-actions">
                  <button className="edit-button" onClick={() => onEditVendor(vendor)}>Edit jasa</button>
                  <button className="delete-button" onClick={() => onDeleteVendor(vendor)}>Hapus jasa</button>
                </div>
                <div
                  className="column-resize-handle"
                  role="separator"
                  aria-label={`Ubah lebar kolom ${vendor.name}`}
                  aria-orientation="vertical"
                  aria-valuemin={vendorColumnMinWidth}
                  aria-valuenow={columnWidths.getWidth(vendor.id)}
                  tabIndex="0"
                  onPointerDown={(event) => columnWidths.startResize(event, vendor.id)}
                  onPointerMove={columnWidths.moveResize}
                  onPointerUp={columnWidths.endResize}
                  onPointerCancel={columnWidths.endResize}
                  onLostPointerCapture={columnWidths.endResize}
                  onKeyDown={(event) => {
                    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                      event.preventDefault();
                      columnWidths.resizeBy(vendor.id, event.key === "ArrowLeft" ? -10 : 10);
                    }
                  }}
                />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {visiblePackageNames.map((packageName) => (
            <tr key={packageName}>
              <th scope="row" className="prewed-package-name">{packageName}</th>
              {sortedVendors.map((vendor, vendorIndex) => {
                const vendorItems = vendorPackageGroups[vendorIndex];
                const item = vendorItems.find((option) => option.packageName === packageName);
                if (!hasPreviousPackageSlots(vendorItems, packageName)) {
                  return <td className="prewed-unavailable" key={vendor.id} />;
                }
                if (!item) {
                  return (
                    <td className="prewed-unavailable" key={vendor.id}>
                      {vendorItems.length >= preweddingPackageNames.length
                        ? "Maksimal 3 paket"
                        : <button className="add-prewed-package" onClick={() => onAddPackage(vendor, packageName)}>＋ Tambah paket</button>}
                    </td>
                  );
                }
                const isChosen = selectedId === item.id;
                const details = item.details?.sections[0]?.items || [];
                return (
                  <td className={`prewed-package-cell ${isChosen ? "prewed-package-selected" : ""}`} key={vendor.id}>
                    {item.shootLocation && <span className="prewed-shoot-badge">{item.shootLocation}</span>}
                    <strong className="prewed-package-price">{formatRupiah(item.price)}</strong>
                    <ul>{details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                    <div className="prewed-actions">
                      <button className="details-button" onClick={() => onDetail(item)}>Detail</button>
                      <button className="edit-button" onClick={() => onEdit(item)}>Edit</button>
                      <button className="delete-button" onClick={() => onDelete(item)}>Hapus</button>
                      <button className={`choose-button ${isChosen ? "chosen-button" : ""}`} onClick={() => onChoose("prewed", item.id)}>{isChosen ? "✓ Dipilih" : "Pilih"}</button>
                    </div>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </>
  );
}

function MuaPackageTable({ items, selectedId, onChoose, onDetail, onEdit, onDelete, onAddPackage, onEditVendor, onDeleteVendor }) {
  const vendors = getMuaVendors(items);
  const vendorPackageGroups = vendors.map((vendor) =>
    items.filter((item) => (item.vendorId || makeVendorId(item.name)) === vendor.id),
  );
  const visiblePackageNames = getVisiblePackageNames(vendorPackageGroups);
  const columnWidths = useVendorColumnWidths("mua", vendors);
  const tableWidth = 110 + vendors.reduce((total, vendor) => total + columnWidths.getWidth(vendor.id), 0);

  return (
    <>
      <div className="vendor-column-toolbar">
        <span>Seret batas kolom vendor untuk mengubah lebarnya.</span>
        <button type="button" className="column-reset-button" onClick={columnWidths.resetWidths}>Reset lebar default</button>
      </div>
      <div className="prewed-table-wrap mua-table-wrap" role="region" aria-label="Perbandingan paket makeup artist" tabIndex="0">
      <table className="prewed-table mua-table" style={{ width: `${tableWidth}px`, minWidth: `${tableWidth}px` }}>
        <colgroup>
          <col style={{ width: "110px" }} />
          {vendors.map((vendor) => <col key={vendor.id} style={{ width: `${columnWidths.getWidth(vendor.id)}px` }} />)}
        </colgroup>
        <thead>
          <tr>
            <th scope="col">Paket</th>
            {vendors.map((vendor) => (
              <th scope="col" key={vendor.id}>
                <strong>{vendor.name}</strong>
                {vendor.instagramUrl && (
                  <a className="vendor-header-instagram" href={vendor.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label={`Buka Instagram ${vendor.name}`}>Instagram ↗</a>
                )}
                <div className="prewed-vendor-actions">
                  <button className="edit-button" onClick={() => onEditVendor(vendor)}>Edit jasa</button>
                  <button className="delete-button" onClick={() => onDeleteVendor(vendor)}>Hapus jasa</button>
                </div>
                <div
                  className="column-resize-handle"
                  role="separator"
                  aria-label={`Ubah lebar kolom ${vendor.name}`}
                  aria-orientation="vertical"
                  aria-valuemin={vendorColumnMinWidth}
                  aria-valuenow={columnWidths.getWidth(vendor.id)}
                  tabIndex="0"
                  onPointerDown={(event) => columnWidths.startResize(event, vendor.id)}
                  onPointerMove={columnWidths.moveResize}
                  onPointerUp={columnWidths.endResize}
                  onPointerCancel={columnWidths.endResize}
                  onLostPointerCapture={columnWidths.endResize}
                  onKeyDown={(event) => {
                    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                      event.preventDefault();
                      columnWidths.resizeBy(vendor.id, event.key === "ArrowLeft" ? -10 : 10);
                    }
                  }}
                />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {visiblePackageNames.map((packageName) => (
            <tr key={packageName}>
              <th scope="row" className="prewed-package-name">{packageName}</th>
              {vendors.map((vendor, vendorIndex) => {
                const vendorItems = vendorPackageGroups[vendorIndex];
                const item = vendorItems.find((option) => option.packageName === packageName);
                if (!hasPreviousPackageSlots(vendorItems, packageName)) {
                  return <td className="prewed-unavailable" key={vendor.id} />;
                }
                if (!item) {
                  return (
                    <td className="prewed-unavailable" key={vendor.id}>
                      {getNextMuaPackageName(items, vendor.id) === packageName
                        ? <button className="add-prewed-package" onClick={() => onAddPackage(vendor, packageName)}>＋ Tambah paket</button>
                        : "Maksimal 3 paket"}
                    </td>
                  );
                }
                const isChosen = selectedId === item.id;
                const serviceLines = getMuaServiceLines(item);
                return (
                  <td className={`prewed-package-cell ${isChosen ? "prewed-package-selected" : ""}`} key={vendor.id}>
                    <div className="mua-package-badges">
                      {item.eventCoverage && <span className="mua-package-badge">{item.eventCoverage}</span>}
                      {item.includesRetouch && <span className="mua-package-badge mua-retouch-badge">Termasuk retouch</span>}
                    </div>
                    <strong className="prewed-package-price">{formatRupiah(item.price)}</strong>
                    {serviceLines.length > 0
                      ? <ul className="mua-package-details">{serviceLines.map((line, index) => <li key={`${line}-${index}`}>{line}</li>)}</ul>
                      : <ul className="mua-package-details"><li>Rincian paket belum ditambahkan</li></ul>}
                    <div className="prewed-actions">
                      <button className="details-button" onClick={() => onDetail(item)}>Detail</button>
                      <button className="edit-button" onClick={() => onEdit(item)}>Edit</button>
                      <button className="delete-button" onClick={() => onDelete(item)}>Hapus</button>
                      <button className={`choose-button ${isChosen ? "chosen-button" : ""}`} onClick={() => onChoose("mua", item.id)}>{isChosen ? "✓ Dipilih" : "Pilih"}</button>
                    </div>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </>
  );
}

function VendorDetailModal({ item, onClose }) {
  const details = item.details;

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="modal vendor-detail-modal" role="dialog" aria-modal="true" aria-labelledby="vendor-detail-title">
        <div className="modal-header">
          <div>
            <span className="eyebrow">DETAIL PAKET VENDOR</span>
            <h2 id="vendor-detail-title">{item.name}</h2>
            <p>{item.packageName ? `${item.packageName} · ` : ""}{item.service}</p>
          </div>
          <button className="modal-close" aria-label="Tutup" onClick={onClose}>×</button>
        </div>
        <div className="detail-price-row"><span>Harga paket tercantum</span><strong>{formatRupiah(item.price)}</strong></div>
        {details ? (
          <>
            <section className="detail-venues">
              <h3>Pilihan gedung</h3>
              <div>{details.venues.length > 0 ? details.venues.map((venue) => <span className="venue-chip" key={venue}>{venue}</span>) : <span className="venue-not-listed">Tidak dicantumkan di PDF</span>}</div>
            </section>
            <div className="detail-sections">
              {details.sections.map((section) => (
                <section className="detail-section" key={section.title}>
                  <h3>{section.title}</h3>
                  <ul>{section.items.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                </section>
              ))}
            </div>
            {details.notes?.length > 0 && (
              <section className="detail-notes">
                <h3>Catatan penting</h3>
                <ul>{details.notes.map((note) => <li key={note}>{note}</li>)}</ul>
              </section>
            )}
            <div className="detail-source-note">Rincian dirangkum dari PDF yang kamu kirim. Konfirmasi kembali harga, ketersediaan gedung, dan detail paket kepada vendor.</div>
            {details.instagram && <a className="vendor-instagram" href={details.instagram} target="_blank" rel="noreferrer">Lihat Instagram {item.name} <span>↗</span></a>}
          </>
        ) : (
          <div className="detail-source-note">Belum ada rincian layanan tambahan untuk vendor ini.</div>
        )}
      </section>
    </div>
  );
}

function getDefaultComparePair(categoryItems, selectedIds) {
  const preferred = categoryItems.find((item) => selectedIds.includes(item.id));
  const firstItem = preferred || categoryItems[0];
  const secondItem = categoryItems.find((item) => item.id !== firstItem?.id);
  return [firstItem?.id || "", secondItem?.id || ""];
}

function ComparePage({ items, selectedIds, budget }) {
  const compareCategories = categories.filter((category) => items.some((item) => item.category === category.id));
  const preferredCategory = items.find((item) => selectedIds.includes(item.id) && items.filter((other) => other.category === item.category).length > 1)?.category;
  const [categoryId, setCategoryId] = useState(
    preferredCategory || compareCategories.find((category) => items.filter((item) => item.category === category.id).length > 1)?.id || compareCategories[0]?.id || "",
  );
  const availableItems = items.filter((item) => item.category === categoryId);
  const [firstId, setFirstId] = useState(() => getDefaultComparePair(availableItems, selectedIds)[0]);
  const [secondId, setSecondId] = useState(() => getDefaultComparePair(availableItems, selectedIds)[1]);
  const first = availableItems.find((item) => item.id === firstId);
  const second = availableItems.find((item) => item.id === secondId);

  function changeCategory(nextCategoryId) {
    const [nextFirst, nextSecond] = getDefaultComparePair(items.filter((item) => item.category === nextCategoryId), selectedIds);
    setCategoryId(nextCategoryId);
    setFirstId(nextFirst);
    setSecondId(nextSecond);
  }

  const itemOptions = availableItems.map((item) => <option value={item.id} key={item.id}>{item.name}{item.packageName ? ` — ${item.packageName}` : ""}</option>);
  const difference = first && second ? Math.abs(first.price - second.price) : 0;
  return (
    <>
      <PageHeading eyebrow="PILIH DENGAN LEBIH YAKIN" title="Bandingkan pilihan" description="Lihat layanan dan dampaknya ke anggaran sebelum menentukan pilihan." />
      <section className="compare-controls panel">
        <div className="compare-control-copy"><span className="compare-control-icon">⇄</span><div><strong>Dua pilihan, satu keputusan terbaik.</strong><p>Bandingkan vendor, layanan, dan alokasi budget secara berdampingan.</p></div></div>
        <div className="compare-category-selector">
          <label>KATEGORI<select value={categoryId} onChange={(event) => changeCategory(event.target.value)}>{compareCategories.map((category) => <option value={category.id} key={category.id}>{category.name} ({items.filter((item) => item.category === category.id).length})</option>)}</select></label>
        </div>
        <div className="compare-selectors">
          <label>PILIHAN PERTAMA<select value={firstId} onChange={(event) => setFirstId(event.target.value)}>{itemOptions}</select></label>
          <span className="versus">VS</span>
          <label>PILIHAN KEDUA<select value={secondId} onChange={(event) => setSecondId(event.target.value)}>{itemOptions}</select></label>
        </div>
      </section>
      {first && second ? (
        <section className="panel compare-result">
          <div className="compare-table-heading"><div><h3>Perbandingan pilihan</h3><p>Semua harga dibandingkan dengan anggaran pernikahanmu.</p></div><span className="budget-chip">Budget {formatRupiah(budget)}</span></div>
          <div className="compare-columns">
            {[first, second].map((item, index) => {
              const share = percent(item.price, budget);
              return (
                <article className={`compare-option ${index === 0 ? "compare-option-first" : ""}`} key={item.id}>
                  <div className="compare-option-top"><span className={`category-icon ${categories.find((category) => category.id === item.category)?.color}`}>{categories.find((category) => category.id === item.category)?.icon}</span><span className="compare-option-tag">PILIHAN {index + 1}</span></div>
                  <h3>{item.name}</h3><p className="compare-category">{categories.find((category) => category.id === item.category)?.name}</p>
                  {item.packageName && <p className="compare-category">{item.packageName}</p>}
                  <div className="compare-price">{formatRupiah(item.price)}</div>
                  <div className="compare-budget-meter"><span style={{ width: `${share}%` }} /></div>
                  <div className="compare-budget-label"><span>{share}% dari budget</span><strong>Sisa {formatRupiah(Math.max(0, budget - item.price))}</strong></div>
                  <div className="compare-service"><span>Termasuk layanan</span><p>{item.service || "Layanan belum ditambahkan"}</p></div>
                </article>
              );
            })}
          </div>
          <div className="compare-summary"><span className="summary-sparkle">✳</span><p><strong>Selisih harga {formatRupiah(difference)}</strong><br />{first.price === second.price ? "Kedua pilihan punya harga yang sama." : `${first.price < second.price ? first.name : second.name} lebih hemat. Pertimbangkan juga layanan yang paling sesuai kebutuhanmu.`}</p></div>
        </section>
      ) : <div className="empty-state panel"><strong>Tambahkan pilihan untuk mulai membandingkan.</strong><p>Kamu perlu minimal dua vendor dalam kategori yang sama.</p></div>}
    </>
  );
}

const guestListTypes = [
  { id: "fisik", title: "Undangan fisik", checkLabel: "Cetak", doneLabel: "sudah dicetak" },
  { id: "online", title: "Undangan online", checkLabel: "Kirim", doneLabel: "sudah dikirim" },
];

function normalizeGuest(guest) {
  if (guest.type) return guest;
  return { id: guest.id, name: guest.name, type: "fisik", done: Boolean(guest.status && guest.status !== "Belum dikirim") };
}

function normalizeGuestName(name) {
  return name.replace(/\s+/g, " ").trim().toLowerCase();
}

const shortMonths = ["JAN", "FEB", "MAR", "APR", "MEI", "JUN", "JUL", "AGU", "SEP", "OKT", "NOV", "DES"];

function NextStepsList({ tasks, onAdd, onToggle, onDelete }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", note: "", date: "" });
  const sortedTasks = [...tasks].sort((first, second) =>
    Number(first.done) - Number(second.done) || (first.date || "9999").localeCompare(second.date || "9999"),
  );
  const doneCount = tasks.filter((task) => task.done).length;

  function submit(event) {
    event.preventDefault();
    const title = form.title.trim();
    if (!title) return;
    onAdd({ id: `task-${Date.now()}`, title, note: form.note.trim(), date: form.date, done: false });
    setForm({ title: "", note: "", date: "" });
    setShowForm(false);
  }

  return (
    <>
      <div className="panel-heading"><div><h3>Langkah berikutnya</h3><p>{tasks.length > 0 ? `${doneCount} dari ${tasks.length} selesai` : "Biar nggak ada yang terlewat."}</p></div><span className="calendar-icon">▦</span></div>
      {sortedTasks.map((task, index) => {
        const [, month, day] = (task.date || "").split("-");
        return (
          <div className={`next-event ${task.done ? "next-event-done" : ""}`} key={task.id}>
            {index < sortedTasks.length - 1 && <span className="event-line" />}
            <input className="event-check" type="checkbox" aria-label={`Tandai selesai: ${task.title}`} checked={task.done} onChange={(event) => onToggle(task.id, event.target.checked)} />
            <div className={`event-date ${index > 0 || task.done ? "event-date-muted" : ""}`}>{task.date ? <><strong>{Number(day)}</strong><span>{shortMonths[Number(month) - 1]}</span></> : <span>—</span>}</div>
            <div className="event-copy"><strong>{task.title}</strong>{task.note && <span>{task.note}</span>}</div>
            <button className="event-delete" aria-label={`Hapus ${task.title}`} onClick={() => { if (window.confirm(`Hapus "${task.title}"?`)) onDelete(task.id); }}>×</button>
          </div>
        );
      })}
      {showForm ? (
        <form className="event-form" onSubmit={submit}>
          <input autoFocus required placeholder="Persiapan, contoh: Fitting baju" value={form.title} onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))} />
          <input placeholder="Catatan (opsional)" value={form.note} onChange={(event) => setForm((current) => ({ ...current, note: event.target.value }))} />
          <input type="date" aria-label="Tanggal" value={form.date} onChange={(event) => setForm((current) => ({ ...current, date: event.target.value }))} />
          <div className="event-form-actions"><button type="button" className="button button-outline" onClick={() => setShowForm(false)}>Batal</button><button type="submit" className="button button-primary">Simpan</button></div>
        </form>
      ) : (
        <button className="add-event" onClick={() => setShowForm(true)}><span>＋</span> Tambah persiapan</button>
      )}
    </>
  );
}

function GuestListPage({ guests, onAdd, onUpdate, onDelete }) {
  const normalizedGuests = guests.map(normalizeGuest);
  const totalDone = normalizedGuests.filter((guest) => guest.done).length;
  return (
    <>
      <PageHeading eyebrow="SIAPA SAJA YANG DIUNDANG" title="List undangan" description="Pisahkan undangan fisik dan online, lalu centang yang sudah dicetak atau dikirim." />
      <section className="finance-stats guest-stats">
        {guestListTypes.map((type) => {
          const typeGuests = normalizedGuests.filter((guest) => guest.type === type.id);
          const done = typeGuests.filter((guest) => guest.done).length;
          return <article className="finance-stat-card" key={type.id}><span className={`finance-stat-icon ${type.id === "fisik" ? "peach" : "yellow"}`}>{type.id === "fisik" ? "✉" : "↗"}</span><span className="stat-label">{type.title}</span><strong>{typeGuests.length} nama</strong><small>{done} {type.doneLabel}</small><div className="progress-track"><span style={{ width: `${percent(done, typeGuests.length)}%` }} /></div></article>;
        })}
        <article className="finance-stat-card"><span className="finance-stat-icon green">✓</span><span className="stat-label">Total undangan</span><strong>{normalizedGuests.length} nama</strong><small>{totalDone} sudah beres</small><div className="progress-track"><span style={{ width: `${percent(totalDone, normalizedGuests.length)}%` }} /></div></article>
      </section>
      <div className="guest-lists">
        {guestListTypes.map((type) => (
          <GuestListPanel
            key={type.id}
            type={type}
            guests={normalizedGuests.filter((guest) => guest.type === type.id)}
            allGuests={normalizedGuests}
            onAdd={(names) => onAdd(names.map((name, index) => ({ id: `guest-${Date.now()}-${index}`, name, type: type.id, done: false })))}
            onUpdate={onUpdate}
            onDelete={onDelete}
          />
        ))}
      </div>
    </>
  );
}

function GuestListPanel({ type, guests, allGuests, onAdd, onUpdate, onDelete }) {
  const [message, setMessage] = useState("");
  const [newNames, setNewNames] = useState("");
  const [query, setQuery] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const done = guests.filter((guest) => guest.done).length;

  function submit(event) {
    event.preventDefault();
    const names = newNames.split(/\r?\n/).map((name) => name.replace(/^\s*\d+[.)\t ]+/, "").replace(/\s+/g, " ").trim()).filter(Boolean);
    if (names.length === 0) return;
    const existing = new Map(allGuests.map((guest) => [normalizeGuestName(guest.name), guest]));
    const accepted = [];
    const skipped = [];
    names.forEach((name) => {
      const key = normalizeGuestName(name);
      const match = existing.get(key);
      if (match) {
        const listTitle = guestListTypes.find((listType) => listType.id === match.type)?.title.toLowerCase();
        skipped.push(match.type === type.id ? name : `${name} (sudah ada di ${listTitle})`);
        return;
      }
      existing.set(key, { name, type: type.id });
      accepted.push(name);
    });
    if (accepted.length > 0) onAdd(accepted);
    setNewNames(skipped.length > 0 && accepted.length === 0 ? newNames : "");
    setMessage(skipped.length > 0
      ? `${accepted.length > 0 ? `${accepted.length} nama ditambahkan. ` : ""}${skipped.length} nama sudah ada, tidak ditambahkan: ${skipped.join(", ")}`
      : "");
  }

  function saveEdit(guest) {
    const name = editingName.replace(/\s+/g, " ").trim();
    const duplicate = allGuests.find((other) => other.id !== guest.id && normalizeGuestName(other.name) === normalizeGuestName(name));
    if (duplicate) {
      const listTitle = guestListTypes.find((listType) => listType.id === duplicate.type)?.title.toLowerCase();
      setMessage(`Nama "${name}" sudah ada di ${listTitle}, perubahan tidak disimpan.`);
    } else if (name) {
      onUpdate({ ...guest, name });
      setMessage("");
    }
    setEditingId(null);
  }

  function removeGuest(guest) {
    if (!window.confirm(`Hapus ${guest.name} dari ${type.title.toLowerCase()}?`)) return;
    onDelete(guest.id);
  }

  return (
    <section className="panel guest-panel">
      <div className="panel-heading"><div><h3>{type.title}</h3><p>{done} dari {guests.length} {type.doneLabel}</p></div><span className="category-count">{guests.length} nama</span></div>
      <form className="guest-add-form" onSubmit={submit}>
        <textarea
          rows="2"
          aria-label={`Tambah nama ke ${type.title.toLowerCase()}`}
          placeholder="Ketik nama, atau tempel banyak nama sekaligus (satu nama per baris)"
          value={newNames}
          onChange={(event) => { setNewNames(event.target.value); setMessage(""); }}
          onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey && !newNames.includes("\n")) submit(event); }}
        />
        <button type="submit" className="button button-primary">＋ Tambah</button>
      </form>
      {message && <p className="guest-duplicate-message" role="status">{message}</p>}
      {guests.length > 0 && <input className="guest-search" aria-label={`Cari di ${type.title.toLowerCase()}`} placeholder="Cari nama" value={query} onChange={(event) => setQuery(event.target.value)} />}
      {guests.length === 0 ? (
        <div className="empty-state"><span>✉</span><strong>Belum ada nama</strong><p>Tambahkan nama lewat kolom di atas.</p></div>
      ) : (
        <div className="generic-table-wrap" role="region" aria-label={`Daftar ${type.title.toLowerCase()}`} tabIndex="0">
          <table className="generic-table guest-table">
            <thead><tr><th scope="col" className="guest-no">No</th><th scope="col">Nama</th><th scope="col" className="guest-check">{type.checkLabel}</th><th scope="col" className="guest-actions-col"><span className="sr-only">Aksi</span></th></tr></thead>
            <tbody>
              {guests.map((guest, index) => {
                if (normalizedQuery && !guest.name.toLowerCase().includes(normalizedQuery)) return null;
                return (
                  <tr key={guest.id} className={guest.done ? "guest-row-done" : ""}>
                    <td className="guest-no">{index + 1}</td>
                    <th scope="row">
                      {editingId === guest.id ? (
                        <input
                          className="guest-name-input"
                          autoFocus
                          value={editingName}
                          onChange={(event) => setEditingName(event.target.value)}
                          onBlur={() => saveEdit(guest)}
                          onKeyDown={(event) => { if (event.key === "Enter") saveEdit(guest); if (event.key === "Escape") setEditingId(null); }}
                        />
                      ) : guest.name}
                    </th>
                    <td className="guest-check"><input type="checkbox" aria-label={`${type.checkLabel} ${guest.name}`} checked={guest.done} onChange={(event) => onUpdate({ ...guest, done: event.target.checked })} /></td>
                    <td className="guest-actions-col"><div className="generic-actions"><button className="edit-button" onClick={() => { setEditingId(guest.id); setEditingName(guest.name); }}>Edit</button><button className="delete-button" onClick={() => removeGuest(guest)}>Hapus</button></div></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

function SeserahanPage({ groups, onChange }) {
  const [newGroupName, setNewGroupName] = useState("");
  const [message, setMessage] = useState("");
  const allItems = groups.flatMap((group) => group.items);
  const total = allItems.reduce((sum, item) => sum + (Number(item.price) || 0), 0);
  const doneItems = allItems.filter((item) => item.done);
  const doneTotal = doneItems.reduce((sum, item) => sum + (Number(item.price) || 0), 0);

  function addGroup(event) {
    event.preventDefault();
    const name = newGroupName.replace(/\s+/g, " ").trim();
    if (!name) return;
    if (groups.some((group) => group.name.toLowerCase() === name.toLowerCase())) {
      setMessage(`Kategori "${name}" sudah ada.`);
      return;
    }
    onChange((current) => [...current, { id: `ses-${Date.now()}`, name, items: [] }]);
    setNewGroupName("");
    setMessage("");
  }

  function updateGroup(groupId, updater) {
    onChange((current) => current.map((group) => group.id === groupId ? updater(group) : group));
  }

  function deleteGroup(group) {
    if (!window.confirm(`Hapus kategori ${group.name} beserta ${group.items.length} barangnya?`)) return;
    onChange((current) => current.filter((savedGroup) => savedGroup.id !== group.id));
  }

  return (
    <>
      <PageHeading eyebrow="HANTARAN PENUH MAKNA" title="List seserahan" description="Catat barang seserahan per kategori, brand, harga, dan yang sudah dibeli." />
      <section className="finance-stats">
        <article className="finance-stat-card"><span className="finance-stat-icon peach">❀</span><span className="stat-label">Total barang</span><strong>{allItems.length} barang</strong><small>{groups.length} kategori</small></article>
        <article className="finance-stat-card"><span className="finance-stat-icon green">✓</span><span className="stat-label">Sudah dibeli</span><strong>{doneItems.length} barang</strong><small>{formatRupiah(doneTotal)}</small><div className="progress-track"><span style={{ width: `${percent(doneItems.length, allItems.length)}%` }} /></div></article>
        <article className="finance-stat-card"><span className="finance-stat-icon yellow">Rp</span><span className="stat-label">Total harga seserahan</span><strong>{formatRupiah(total)}</strong><small>Sisa belum dibeli {formatRupiah(total - doneTotal)}</small></article>
      </section>
      <section className="panel guest-panel seserahan-panel">
        <div className="panel-heading"><div><h3>Seserahan</h3><p>Centang Done jika barang sudah dibeli.</p></div></div>
        <form className="seserahan-group-form" onSubmit={addGroup}>
          <input aria-label="Nama kategori baru" placeholder="Tambah kategori, contoh: Makeup" value={newGroupName} onChange={(event) => { setNewGroupName(event.target.value); setMessage(""); }} />
          <button type="submit" className="button button-outline">＋ Tambah kategori</button>
        </form>
        {message && <p className="guest-duplicate-message" role="status">{message}</p>}
        {groups.length === 0 ? (
          <div className="empty-state"><span>❀</span><strong>Belum ada kategori</strong><p>Tambahkan kategori seperti Skincare atau Bodycare.</p></div>
        ) : (
          <div className="generic-table-wrap seserahan-table-wrap" role="region" aria-label="Daftar seserahan" tabIndex="0">
            <table className="generic-table seserahan-table">
              <thead><tr><th scope="col" className="guest-no">No</th><th scope="col">List seserahan</th><th scope="col">Detail</th><th scope="col">Brand</th><th scope="col" className="guest-check">Done</th><th scope="col" className="seserahan-price">Harga</th><th scope="col" className="guest-actions-col"><span className="sr-only">Aksi</span></th></tr></thead>
              {groups.map((group, index) => (
                <SeserahanGroup key={group.id} number={index + 1} group={group} onUpdate={(updater) => updateGroup(group.id, updater)} onDelete={() => deleteGroup(group)} />
              ))}
              <tfoot><tr><th colSpan="5" scope="row">Total semua</th><td className="seserahan-price">{formatRupiah(total)}</td><td /></tr></tfoot>
            </table>
          </div>
        )}
      </section>
    </>
  );
}

const emptySeserahanRow = { detail: "", brand: "", price: "" };

function SeserahanGroup({ number, group, onUpdate, onDelete }) {
  const [newRow, setNewRow] = useState(emptySeserahanRow);
  const [editingId, setEditingId] = useState(null);
  const [editRow, setEditRow] = useState(emptySeserahanRow);
  const [renaming, setRenaming] = useState(false);
  const [groupName, setGroupName] = useState(group.name);
  const groupTotal = group.items.reduce((sum, item) => sum + (Number(item.price) || 0), 0);
  const rowSpan = group.items.length + 1;

  function addItem(event) {
    event.preventDefault();
    const detail = newRow.detail.trim();
    if (!detail) return;
    onUpdate((current) => ({ ...current, items: [...current.items, { id: `ses-item-${Date.now()}`, detail, brand: newRow.brand.trim(), price: Math.max(0, Number(newRow.price) || 0), done: false }] }));
    setNewRow(emptySeserahanRow);
  }

  function saveEdit(item) {
    const detail = editRow.detail.trim();
    if (detail) {
      onUpdate((current) => ({ ...current, items: current.items.map((savedItem) => savedItem.id === item.id ? { ...savedItem, detail, brand: editRow.brand.trim(), price: Math.max(0, Number(editRow.price) || 0) } : savedItem) }));
    }
    setEditingId(null);
  }

  function updateItem(itemId, changes) {
    onUpdate((current) => ({ ...current, items: current.items.map((item) => item.id === itemId ? { ...item, ...changes } : item) }));
  }

  function deleteItem(item) {
    if (!window.confirm(`Hapus ${item.detail} dari ${group.name}?`)) return;
    onUpdate((current) => ({ ...current, items: current.items.filter((savedItem) => savedItem.id !== item.id) }));
  }

  function saveGroupName() {
    const name = groupName.trim();
    if (name) onUpdate((current) => ({ ...current, name }));
    else setGroupName(group.name);
    setRenaming(false);
  }

  const groupCell = (
    <>
      <td className="guest-no seserahan-group-cell" rowSpan={rowSpan}>{number}</td>
      <th scope="rowgroup" className="seserahan-group-cell" rowSpan={rowSpan}>
        {renaming ? (
          <input className="guest-name-input" autoFocus value={groupName} onChange={(event) => setGroupName(event.target.value)} onBlur={saveGroupName} onKeyDown={(event) => { if (event.key === "Enter") saveGroupName(); if (event.key === "Escape") { setGroupName(group.name); setRenaming(false); } }} />
        ) : <strong>{group.name}</strong>}
        <div className="seserahan-group-actions">
          <button className="edit-button" onClick={() => { setGroupName(group.name); setRenaming(true); }}>Ubah</button>
          <button className="delete-button" onClick={onDelete}>Hapus</button>
        </div>
      </th>
    </>
  );

  return (
    <tbody className="seserahan-group">
      {group.items.map((item, index) => (
        <tr key={item.id} className={item.done ? "guest-row-done" : ""}>
          {index === 0 && groupCell}
          {editingId === item.id ? (
            <>
              <td><input className="guest-name-input" autoFocus value={editRow.detail} onChange={(event) => setEditRow((current) => ({ ...current, detail: event.target.value }))} onKeyDown={(event) => { if (event.key === "Enter") saveEdit(item); if (event.key === "Escape") setEditingId(null); }} /></td>
              <td><input className="guest-name-input" value={editRow.brand} onChange={(event) => setEditRow((current) => ({ ...current, brand: event.target.value }))} onKeyDown={(event) => { if (event.key === "Enter") saveEdit(item); if (event.key === "Escape") setEditingId(null); }} /></td>
              <td className="guest-check"><input type="checkbox" aria-label={`Done ${item.detail}`} checked={item.done} onChange={(event) => updateItem(item.id, { done: event.target.checked })} /></td>
              <td className="seserahan-price"><input className="guest-name-input" type="number" min="0" value={editRow.price} onChange={(event) => setEditRow((current) => ({ ...current, price: event.target.value }))} onKeyDown={(event) => { if (event.key === "Enter") saveEdit(item); if (event.key === "Escape") setEditingId(null); }} /></td>
              <td className="guest-actions-col"><div className="generic-actions"><button className="edit-button" onClick={() => saveEdit(item)}>Simpan</button><button className="delete-button" onClick={() => setEditingId(null)}>Batal</button></div></td>
            </>
          ) : (
            <>
              <td>{item.detail}</td>
              <td>{item.brand || <span className="wo-not-listed">—</span>}</td>
              <td className="guest-check"><input type="checkbox" aria-label={`Done ${item.detail}`} checked={item.done} onChange={(event) => updateItem(item.id, { done: event.target.checked })} /></td>
              <td className="seserahan-price">{formatRupiah(item.price)}</td>
              <td className="guest-actions-col"><div className="generic-actions"><button className="edit-button" onClick={() => { setEditingId(item.id); setEditRow({ detail: item.detail, brand: item.brand || "", price: String(item.price || "") }); }}>Edit</button><button className="delete-button" onClick={() => deleteItem(item)}>Hapus</button></div></td>
            </>
          )}
        </tr>
      ))}
      <tr className="seserahan-add-row">
        {group.items.length === 0 && groupCell}
        <td><input className="guest-name-input" aria-label={`Detail barang ${group.name}`} placeholder="Detail, contoh: Facial wash" value={newRow.detail} onChange={(event) => setNewRow((current) => ({ ...current, detail: event.target.value }))} onKeyDown={(event) => { if (event.key === "Enter") addItem(event); }} /></td>
        <td><input className="guest-name-input" aria-label={`Brand barang ${group.name}`} placeholder="Brand" value={newRow.brand} onChange={(event) => setNewRow((current) => ({ ...current, brand: event.target.value }))} onKeyDown={(event) => { if (event.key === "Enter") addItem(event); }} /></td>
        <td />
        <td className="seserahan-price"><input className="guest-name-input" aria-label={`Harga barang ${group.name}`} type="number" min="0" placeholder="Harga" value={newRow.price} onChange={(event) => setNewRow((current) => ({ ...current, price: event.target.value }))} onKeyDown={(event) => { if (event.key === "Enter") addItem(event); }} /></td>
        <td className="guest-actions-col"><button className="edit-button seserahan-add-button" onClick={addItem}>＋ Tambah</button></td>
      </tr>
      <tr className="seserahan-total-row"><th colSpan="5" scope="row">Total {group.name}</th><td className="seserahan-price">{formatRupiah(groupTotal)}</td><td /></tr>
    </tbody>
  );
}

function FinancePage({ budget, savings, spend, vendorSpend, seserahanSpend, seserahanDoneSpend, onOpenSeserahan, transactions, onBudgetChange, onAddTransaction }) {
  const [amount, setAmount] = useState("");
  const [label, setLabel] = useState("");
  const remaining = Math.max(0, budget - spend);
  const savingProgress = percent(savings, budget);

  function addTransaction(event) {
    event.preventDefault();
    const parsedAmount = Number(amount);
    if (!parsedAmount || parsedAmount < 1) return;
    onAddTransaction({ id: `tx-${Date.now()}`, label: label.trim() || "Setoran tabungan", date: new Intl.DateTimeFormat("id-ID", { day: "2-digit", month: "short", year: "numeric" }).format(new Date()), amount: parsedAmount });
    setAmount("");
    setLabel("");
  }

  return (
    <>
      <PageHeading eyebrow="ATUR DANA DENGAN TENANG" title="Keuangan & budget" description="Pantau pengeluaran, tabungan, dan ruang budget yang masih tersedia." />
      <section className="finance-hero">
        <div className="finance-hero-top"><span>ANGGARAN PERNIKAHAN</span><span className="finance-hero-sparkle">✳</span></div>
        <div className="finance-hero-amount">{formatRupiah(budget)}</div>
        <p>Sesuaikan budget total sesuai rencana kalian.</p>
        <label className="budget-edit"><span>Ubah anggaran</span><div><span>Rp</span><input aria-label="Anggaran total" type="number" min="0" value={budget} onChange={(event) => onBudgetChange(Number(event.target.value))} /></div></label>
        <div className="finance-progress"><div><span>Budget terpakai</span><strong>{percent(spend, budget)}%</strong></div><div className="finance-progress-track"><span style={{ width: `${percent(spend, budget)}%` }} /></div><div className="finance-progress-labels"><span>{formatRupiah(spend)} terpakai</span><span>{formatRupiah(remaining)} tersisa</span></div></div>
      </section>
      <section className="finance-stats finance-stats-four">
        <article className="finance-stat-card"><span className="finance-stat-icon peach">↗</span><span className="stat-label">Total pilihan vendor</span><strong>{formatRupiah(vendorSpend)}</strong><small>Dari vendor yang sudah dipilih</small></article>
        <article className="finance-stat-card"><span className="finance-stat-icon peach">❀</span><span className="stat-label">Total seserahan</span><strong>{formatRupiah(seserahanSpend)}</strong><small>{formatRupiah(seserahanDoneSpend)} sudah dibeli · <button type="button" className="finance-inline-link" onClick={onOpenSeserahan}>Lihat list</button></small><div className="progress-track"><span style={{ width: `${percent(seserahanDoneSpend, seserahanSpend)}%` }} /></div></article>
        <article className="finance-stat-card savings-card"><span className="finance-stat-icon green">♡</span><span className="stat-label">Dana tabungan saat ini</span><strong>{formatRupiah(savings)}</strong><small>{savingProgress}% dari total anggaran</small><div className="progress-track"><span style={{ width: `${savingProgress}%` }} /></div></article>
        <article className="finance-stat-card"><span className="finance-stat-icon yellow">⌁</span><span className="stat-label">Ruang budget tersedia</span><strong>{formatRupiah(remaining)}</strong><small>Setelah vendor & seserahan</small></article>
      </section>
      <section className="finance-lower">
        <div className="panel transactions-panel">
          <div className="panel-heading"><div><h3>Riwayat tabungan</h3><p>Catatan dana yang sudah kalian sisihkan.</p></div><span className="category-count">{transactions.length} transaksi</span></div>
          <form className="transaction-form" onSubmit={addTransaction}>
            <input aria-label="Nama setoran" placeholder="Contoh: Tabungan bulanan" value={label} onChange={(event) => setLabel(event.target.value)} />
            <div className="transaction-amount"><span>Rp</span><input aria-label="Jumlah setoran" type="number" min="1" placeholder="Jumlah setoran" value={amount} onChange={(event) => setAmount(event.target.value)} /></div>
            <button className="button button-primary" type="submit">＋ Catat</button>
          </form>
          <div className="transaction-list">{transactions.map((transaction) => <div className="transaction-row" key={transaction.id}><span className="transaction-icon">↙</span><span className="transaction-copy"><strong>{transaction.label}</strong><small>{transaction.date}</small></span><strong className="transaction-value">+ {formatRupiah(transaction.amount)}</strong></div>)}</div>
        </div>
        <div className="panel finance-note-panel"><span className="note-sparkle">✳</span><h3>Rencana yang matang,<br /><em>hati yang lebih tenang.</em></h3><p>Catat setiap pemasukan, pilihan vendor, dan seserahan supaya kalian selalu tahu posisi keuangan saat ini.</p>        <div className="note-savings"><span>Anggaran total</span><strong>{formatRupiah(budget)}</strong></div><div className="note-savings"><span>Dana tabungan</span><strong>{formatRupiah(savings)}</strong></div><div className="finance-note-link">Semua data tersimpan otomatis <span>✓</span></div></div>
      </section>
    </>
  );
}

function AddItemModal({ category, initialItem, prewedVendor, presetPackageName, existingItems, onClose, onSave }) {
  const packageFormVendor = prewedVendor;
  const [name, setName] = useState(initialItem?.name || "");
  const [service, setService] = useState(initialItem?.service || "");
  const [mapsUrl, setMapsUrl] = useState(initialItem?.mapsUrl || "");
  const [instagramUrl, setInstagramUrl] = useState(initialItem?.instagramUrl || "");
  const [price, setPrice] = useState(initialItem ? String(initialItem.price) : "");
  const [prewedDetails, setPrewedDetails] = useState(initialItem?.details?.sections[0]?.items.join("\n") || "");
  const [shootLocation, setShootLocation] = useState(initialItem?.shootLocation || "");
  const [muaEventCoverage, setMuaEventCoverage] = useState(initialItem?.eventCoverage || muaDefaultEventCoverageByPackage[presetPackageName] || muaDefaultEventCoverageByPackage["Paket 1"]);
  const [muaIncludesRetouch, setMuaIncludesRetouch] = useState(initialItem?.includesRetouch ?? false);
  const [formError, setFormError] = useState("");
  const active = categories.find((item) => item.id === category);
  const isWeddingOrganizer = category === "wo";
  const isPrewedding = category === "prewed";
  const isMakeupArtist = category === "mua";
  const initialDetails = initialItem?.details;
  const [packageFields, setPackageFields] = useState({
    venues: initialDetails?.venues?.join("\n") || "",
    pelaminan: initialDetails?.sections.find((section) => section.title === "Pelaminan")?.items.join("\n") || "",
    catering: initialDetails?.sections.find((section) => section.title === "Catering")?.items.join("\n") || "",
    documentation: initialDetails?.sections.find((section) => section.title === "Dokumentasi")?.items.join("\n") || "",
    wardrobe: initialDetails?.sections.find((section) => section.title === "Wardrobe")?.items.join("\n") || "",
    makeup: initialDetails?.sections.find((section) => section.title === "Make Up")?.items.join("\n") || "",
    entertainment: initialDetails?.sections.find((section) => section.title === "Entertainment")?.items.join("\n") || "",
    equipment: initialDetails?.sections.find((section) => section.title === "Perlengkapan")?.items.join("\n") || "",
    bonus: initialDetails?.sections.find((section) => section.title === "Bonus")?.items.join("\n") || "",
    instagram: initialDetails?.instagram || "",
  });

  function updatePackageField(field, value) {
    setPackageFields((current) => ({ ...current, [field]: value }));
  }

  function submit(event) {
    event.preventDefault();
    const parsedPrice = Number(price);
    if ((!isPrewedding && !(isMakeupArtist && packageFormVendor) && !name.trim()) || !parsedPrice || parsedPrice < 0) return;
    const newItem = {
      id: initialItem?.id || `item-${Date.now()}`,
      category,
      name: name.trim(),
      service: service.trim(),
      price: parsedPrice,
    };
    if (mapsColumnCategories.has(category)) {
      const trimmedMapsUrl = mapsUrl.trim();
      if (trimmedMapsUrl) newItem.mapsUrl = trimmedMapsUrl;
    }
    if (instagramColumnCategories.has(category)) {
      const trimmedInstagramUrl = instagramUrl.trim();
      if (trimmedInstagramUrl) newItem.instagramUrl = trimmedInstagramUrl;
    }
    if (isPrewedding) {
      const vendorName = (prewedVendor?.name || initialItem?.name || "").trim();
      const vendorId = prewedVendor?.id || initialItem?.vendorId;
      const nextPackageName = getNextPreweddingPackageName(existingItems, vendorId, initialItem?.id);
      const packageName = initialItem?.packageName || nextPackageName;
      if (!vendorName || !vendorId || !packageName) {
        setFormError("Nama jasa prewed dan slot paket wajib tersedia.");
        return;
      }
      const duplicate = existingItems.some((item) =>
        item.id !== initialItem?.id && item.vendorId === vendorId && item.packageName.toLowerCase() === packageName.toLowerCase(),
      );
      if (duplicate) {
        setFormError(`${vendorName} sudah memiliki ${packageName}.`);
        return;
      }
      const vendorPackageCount = existingItems.filter((item) => item.id !== initialItem?.id && item.vendorId === vendorId).length;
      if (vendorPackageCount >= 3 && (!initialItem || initialItem.vendorId !== vendorId)) {
        setFormError(`${vendorName} sudah memiliki 3 paket. Maksimal 3 paket untuk setiap vendor.`);
        return;
      }
      if (!preweddingShootLocations.includes(shootLocation)) {
        setFormError("Pilih lokasi pemotretan terlebih dahulu.");
        return;
      }
      const details = prewedDetails.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
      newItem.name = vendorName;
      newItem.vendorId = vendorId;
      newItem.packageName = packageName;
      newItem.shootLocation = shootLocation;
      newItem.service = details.join(" · ") || `${packageName} prewedding`;
      newItem.details = {
        venues: [],
        sections: [{ title: packageName, items: details }],
        notes: [],
        instagram: "",
      };
    }
    if (isMakeupArtist) {
      const vendorName = (packageFormVendor?.name || name).trim();
      const vendorId = packageFormVendor?.id || initialItem?.vendorId || makeVendorId(vendorName);
      const vendorItems = existingItems.filter((item) =>
        item.category === "mua"
        && (item.vendorId || makeVendorId(item.name)) === vendorId
        && item.id !== initialItem?.id,
      );
      const packageName = initialItem?.packageName || getNextMuaPackageName(existingItems, vendorId);
      if (!vendorName || !vendorId || !packageName) {
        setFormError("Nama vendor dan slot paket wajib tersedia.");
        return;
      }
      if (vendorItems.some((item) => item.packageName === packageName)) {
        setFormError(`${vendorName} sudah memiliki ${packageName}.`);
        return;
      }
      if (!muaEventCoverages.includes(muaEventCoverage)) {
        setFormError("Pilih cakupan acara terlebih dahulu.");
        return;
      }
      newItem.name = vendorName;
      newItem.vendorId = vendorId;
      const vendorInstagramUrl = initialItem?.vendorInstagramUrl || vendorItems.find((item) => item.vendorInstagramUrl)?.vendorInstagramUrl;
      if (vendorInstagramUrl) newItem.vendorInstagramUrl = vendorInstagramUrl;
      newItem.packageName = packageName;
      newItem.eventCoverage = muaEventCoverage;
      newItem.includesRetouch = muaIncludesRetouch;
      newItem.service = service.trim() || [muaEventCoverage, muaIncludesRetouch ? "Termasuk retouch" : ""].filter(Boolean).join(" · ");
    }
    if (isWeddingOrganizer) {
      const splitLines = (value) => value.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
      const fields = [
        ["Pelaminan", packageFields.pelaminan],
        ["Catering", packageFields.catering],
        ["Dokumentasi", packageFields.documentation],
        ["Wardrobe", packageFields.wardrobe],
        ["Make Up", packageFields.makeup],
        ["Entertainment", packageFields.entertainment],
        ["Perlengkapan", packageFields.equipment],
        ["Bonus", packageFields.bonus],
      ];
      const sections = fields.map(([title, value]) => ({ title, items: splitLines(value) })).filter((section) => section.items.length > 0);
      const detailLines = fields.flatMap(([, value]) => splitLines(value));
      newItem.sortOrder = initialItem?.sortOrder ?? 100;
      newItem.service = detailLines.slice(0, 3).join(" · ") || "Paket wedding organizer";
      newItem.details = {
        venues: splitLines(packageFields.venues),
        sections,
        notes: initialDetails?.notes || [],
        instagram: packageFields.instagram.trim(),
      };
    }
    onSave(category, newItem);
    onClose();
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className={`modal ${isWeddingOrganizer ? "wo-add-modal" : ""}`} role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-header"><div><span className="eyebrow">{initialItem ? "UBAH DATA" : "TAMBAHKAN KE DAFTAR"}</span><h2 id="modal-title">{isPrewedding ? `${initialItem ? "Edit paket" : "Tambah paket"} — ${prewedVendor?.name || initialItem?.name || active?.name}` : isMakeupArtist ? `${initialItem ? "Edit paket" : "Tambah paket"} — ${packageFormVendor?.name || name || active?.name}` : `${initialItem ? "Edit" : "Pilihan"} ${active?.name}`}</h2><p>{isWeddingOrganizer ? "Isi detail paket untuk ditampilkan di tabel WO." : isPrewedding ? "Isi harga dan rincian paket untuk jasa prewed ini." : isMakeupArtist ? "Atur cakupan acara, retouch, harga, dan rincian paket makeup." : "Simpan detail vendor supaya gampang dibandingkan nanti."}</p></div><button className="modal-close" aria-label="Tutup" onClick={onClose}>×</button></div>
        <form className={`modal-form ${isWeddingOrganizer ? "wo-modal-form" : ""} ${isPrewedding ? "prewed-modal-form" : ""} ${isMakeupArtist ? "mua-modal-form" : ""}`} onSubmit={submit}>
          {isPrewedding ? (
            <>
              <label className="prewed-vendor-readonly">Nama jasa prewed<strong>{prewedVendor?.name || initialItem?.name}</strong></label>
              <label className="prewed-vendor-readonly">Nama paket<strong>{initialItem?.packageName || getNextPreweddingPackageName(existingItems, prewedVendor?.id) || presetPackageName || "Paket penuh"}</strong><small>Nama paket ditentukan otomatis sesuai urutan slot.</small></label>
              <label>Harga paket<div className="input-with-prefix"><span>Rp</span><input required min="1" type="number" placeholder="0" value={price} onChange={(event) => setPrice(event.target.value)} /></div></label>
              <fieldset className="chip-fieldset">
                <legend>Lokasi pemotretan</legend>
                <div className="chip-options">
                  {preweddingShootLocations.map((location, index) => (
                    <label className="chip-option" key={location}>
                      <input type="radio" name="prewed-shoot-location" value={location} required={index === 0} checked={shootLocation === location} onChange={() => { setShootLocation(location); setFormError(""); }} />
                      <span>{location}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <label className="prewed-details-input">Rincian paket<textarea rows="7" placeholder={"Satu rincian per baris, contoh:\n2 konsep / wardrobe\n1 frame + foto 20R\nSemua file via flashdisk"} value={prewedDetails} onChange={(event) => setPrewedDetails(event.target.value)} /></label>
              {formError && <p className="form-error">{formError}</p>}
            </>
          ) : isMakeupArtist ? (
            <>
              {packageFormVendor
                ? <label className="prewed-vendor-readonly">Nama vendor<strong>{packageFormVendor.name}</strong></label>
                : <label>Nama vendor<input autoFocus required placeholder="Contoh: Laras Makeup" value={name} onChange={(event) => {
                    const value = event.target.value;
                    setName(value);
                    setFormError("");
                    const nextPackageName = getNextMuaPackageName(existingItems, makeVendorId(value));
                    setMuaEventCoverage(muaDefaultEventCoverageByPackage[nextPackageName] || muaDefaultEventCoverageByPackage["Paket 1"]);
                  }} /></label>}
              <label className="prewed-vendor-readonly">Nama paket<strong>{initialItem?.packageName || getNextMuaPackageName(existingItems, packageFormVendor?.id || makeVendorId(name)) || presetPackageName || "Paket penuh"}</strong><small>Nama paket ditentukan otomatis sesuai urutan slot.</small></label>
              <label>Harga paket<div className="input-with-prefix"><span>Rp</span><input required min="1" type="number" placeholder="0" value={price} onChange={(event) => setPrice(event.target.value)} /></div></label>
              <fieldset className="chip-fieldset">
                <legend>Cakupan acara</legend>
                <div className="chip-options">
                  {muaEventCoverages.map((coverage, index) => (
                    <label className="chip-option" key={coverage}>
                      <input type="radio" name="mua-event-coverage" value={coverage} required={index === 0} checked={muaEventCoverage === coverage} onChange={() => { setMuaEventCoverage(coverage); setFormError(""); }} />
                      <span>{coverage}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <label className="mua-retouch-toggle"><input type="checkbox" checked={muaIncludesRetouch} onChange={(event) => setMuaIncludesRetouch(event.target.checked)} /><span>Termasuk retouch</span></label>
              <label className="mua-service-input">Detail paket<textarea rows="3" placeholder={"Satu rincian per baris, contoh:\nIbu\nTouch-up"} value={service} onChange={(event) => setService(event.target.value)} /></label>
              {formError && <p className="form-error">{formError}</p>}
            </>
          ) : isWeddingOrganizer ? (
            <>
              <label>Nama vendor<input autoFocus required placeholder="Contoh: Bintang Pesta" value={name} onChange={(event) => setName(event.target.value)} /></label>
              <label>Harga paket<div className="input-with-prefix"><span>Rp</span><input required min="1" type="number" placeholder="0" value={price} onChange={(event) => setPrice(event.target.value)} /></div></label>
              <label>Gedung<textarea rows="2" placeholder={"Satu pilihan per baris, contoh:\nGedung UIN"} value={packageFields.venues} onChange={(event) => updatePackageField("venues", event.target.value)} /></label>
              {[
                ["pelaminan", "Pelaminan"],
                ["catering", "Catering"],
                ["documentation", "Dokumentasi"],
                ["wardrobe", "Wardrobe"],
                ["makeup", "Make Up"],
                ["entertainment", "Entertainment"],
                ["equipment", "Perlengkapan"],
                ["bonus", "Bonus"],
              ].map(([field, label]) => (
                <label key={field}>{label}<textarea rows="2" placeholder="Satu rincian per baris" value={packageFields[field]} onChange={(event) => updatePackageField(field, event.target.value)} /></label>
              ))}
              <label className="wo-instagram-input">Instagram<input type="url" placeholder="https://www.instagram.com/nama_vendor/" value={packageFields.instagram} onChange={(event) => updatePackageField("instagram", event.target.value)} /></label>
            </>
          ) : (
            <>
              <label>Nama vendor / pilihan<input autoFocus required placeholder="Nama vendor" value={name} onChange={(event) => setName(event.target.value)} /></label>
              <label>Harga paket<div className="input-with-prefix"><span>Rp</span><input required min="1" type="number" placeholder="0" value={price} onChange={(event) => setPrice(event.target.value)} /></div></label>
              <label className="generic-service-input">Jasa yang ditawarkan<textarea rows="3" placeholder="Rincian layanan, satu item per baris" value={service} onChange={(event) => setService(event.target.value)} /></label>
              {mapsColumnCategories.has(category) && (
                <label className="generic-maps-input">Google Maps<input type="url" placeholder="https://maps.app.goo.gl/..." value={mapsUrl} onChange={(event) => setMapsUrl(event.target.value)} /></label>
              )}
              {instagramColumnCategories.has(category) && (
                <label className="generic-maps-input">Instagram<input type="url" placeholder="https://www.instagram.com/nama_vendor/" value={instagramUrl} onChange={(event) => setInstagramUrl(event.target.value)} /></label>
              )}
            </>
          )}
          <div className="modal-actions"><button type="button" className="button button-outline" onClick={onClose}>Batal</button><button type="submit" className="button button-primary">{initialItem ? "Simpan perubahan" : isPrewedding || isMakeupArtist ? "Simpan paket" : "Simpan pilihan"} <span>→</span></button></div>
        </form>
      </section>
    </div>
  );
}

function PreweddingVendorModal({ initialVendor, existingVendors, onClose, onSave }) {
  const [name, setName] = useState(initialVendor?.name || "");
  const [instagramUrl, setInstagramUrl] = useState(initialVendor?.instagramUrl || "");
  const [error, setError] = useState("");

  function submit(event) {
    event.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      setError("Nama jasa prewed wajib diisi.");
      return;
    }
    const duplicate = existingVendors.some((vendor) =>
      vendor.id !== initialVendor?.id && vendor.name.trim().toLowerCase() === trimmedName.toLowerCase(),
    );
    if (duplicate) {
      setError("Nama jasa ini sudah ada di daftar.");
      return;
    }
    const generatedId = makeVendorId(trimmedName) || `vendor-${Date.now()}`;
    const idInUse = existingVendors.some((vendor) => vendor.id === generatedId && vendor.id !== initialVendor?.id);
    onSave({ ...initialVendor, id: initialVendor?.id || (idInUse ? `${generatedId}-${Date.now()}` : generatedId), name: trimmedName, instagramUrl: instagramUrl.trim() });
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="modal prewed-vendor-modal" role="dialog" aria-modal="true" aria-labelledby="prewed-vendor-title">
        <div className="modal-header">
          <div><span className="eyebrow">{initialVendor ? "UBAH JASA" : "JASA PREWEDDING"}</span><h2 id="prewed-vendor-title">{initialVendor ? "Edit jasa" : "Tambah nama jasa"}</h2><p>Nama jasa disimpan terpisah dari paket. Paketnya bisa ditambahkan dari tabel.</p></div>
          <button className="modal-close" aria-label="Tutup" onClick={onClose}>×</button>
        </div>
        <form className="modal-form" onSubmit={submit}>
          <label>Nama jasa prewed<input autoFocus required placeholder="Contoh: Lomo Photography" value={name} onChange={(event) => { setName(event.target.value); setError(""); }} /></label>
          <label>Instagram<input type="url" placeholder="https://www.instagram.com/nama_vendor/" value={instagramUrl} onChange={(event) => setInstagramUrl(event.target.value)} /></label>
          {error && <p className="form-error">{error}</p>}
          <div className="modal-actions"><button type="button" className="button button-outline" onClick={onClose}>Batal</button><button type="submit" className="button button-primary">{initialVendor ? "Simpan perubahan" : "Tambah jasa"} <span>→</span></button></div>
        </form>
      </section>
    </div>
  );
}

function MuaVendorModal({ initialVendor, existingVendors, onClose, onSave }) {
  const [name, setName] = useState(initialVendor.name);
  const [instagramUrl, setInstagramUrl] = useState(initialVendor.instagramUrl || "");
  const [error, setError] = useState("");

  function submit(event) {
    event.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      setError("Nama jasa MUA wajib diisi.");
      return;
    }
    const vendorId = makeVendorId(trimmedName) || `mua-${Date.now()}`;
    const duplicate = existingVendors.some((vendor) =>
      vendor.id !== initialVendor.id
      && (vendor.id === vendorId || vendor.name.trim().toLowerCase() === trimmedName.toLowerCase()),
    );
    if (duplicate) {
      setError("Nama jasa MUA ini sudah ada di daftar.");
      return;
    }
    onSave({ id: vendorId, name: trimmedName, instagramUrl: instagramUrl.trim() });
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="modal prewed-vendor-modal" role="dialog" aria-modal="true" aria-labelledby="mua-vendor-title">
        <div className="modal-header">
          <div><span className="eyebrow">UBAH JASA MUA</span><h2 id="mua-vendor-title">Edit vendor</h2><p>Nama dan Instagram akan diterapkan ke semua paket milik vendor ini.</p></div>
          <button className="modal-close" aria-label="Tutup" onClick={onClose}>×</button>
        </div>
        <form className="modal-form" onSubmit={submit}>
          <label>Nama jasa MUA<input autoFocus required value={name} onChange={(event) => { setName(event.target.value); setError(""); }} /></label>
          <label>Instagram<input type="url" placeholder="https://www.instagram.com/nama_vendor/" value={instagramUrl} onChange={(event) => setInstagramUrl(event.target.value)} /></label>
          {error && <p className="form-error">{error}</p>}
          <div className="modal-actions"><button type="button" className="button button-outline" onClick={onClose}>Batal</button><button type="submit" className="button button-primary">Simpan perubahan <span>→</span></button></div>
        </form>
      </section>
    </div>
  );
}

function ConfirmDeleteModal({ item, onCancel, onConfirm }) {
  const isPrewedVendor = item.isPrewedVendor;
  const isMuaVendor = item.isMuaVendor;
  const isVendor = isPrewedVendor || isMuaVendor;
  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onCancel(); }}>
      <section className="modal delete-modal" role="alertdialog" aria-modal="true" aria-labelledby="delete-title">
        <div className="modal-header">
          <div><span className="eyebrow">{isPrewedVendor ? "HAPUS JASA PREWED" : isMuaVendor ? "HAPUS JASA MUA" : "HAPUS PILIHAN"}</span><h2 id="delete-title">Hapus {item.name}?</h2><p>{isVendor ? "Nama jasa dan semua paket di dalamnya akan dihapus. Tindakan ini tidak bisa dibatalkan." : "Data paket ini akan dihapus dari daftar. Tindakan ini tidak bisa dibatalkan."}</p></div>
          <button className="modal-close" aria-label="Tutup" onClick={onCancel}>×</button>
        </div>
        <div className="modal-actions"><button className="button button-outline" onClick={onCancel}>Batal</button><button className="button delete-confirm-button" onClick={onConfirm}>Ya, hapus</button></div>
      </section>
    </div>
  );
}

export default App;
