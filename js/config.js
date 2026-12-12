/* ===== EDIT EVERYTHING HERE ===== */
window.WEDDING = {
  siteTitle: "Farzeena & Abidh — The Wedding Invitation",
  shareText: "With the blessings of Allah, we invite you to the wedding of Farzeena & Abidh — Nikah on Sunday, 17 January 2027 at A H Regency, Kanjirakod.",

  bride: { name: "Farzeena P.A.", first: "Farzeena", arabic: "فرزينة",
           parentsLine: "Daughter of Mr. Abdul Azeez P.H. & Mrs. Shakeela K.A.",
           parentsShort: "Abdul Azeez & Shakeela",
           address: ["Poovathingal House,", "Mangalam, Wadakanchery,", "Thrissur."],
           grand: [{ label: "Granddaughter of", lines: ["Mr. Hydrose (Late)", "& Mrs. Nabeesa"] },
                   { label: "And", lines: ["Mr. Aboobacker", "& Mrs. Jameela"] }] },
  groom: { name: "Abidh P.B.", first: "Abidh", arabic: "عابد",
           parentsLine: "Son of Mr. Basheer (Late) & Mrs. Amina Basheer",
           parentsShort: "Basheer (Late) & Amina",
           address: ["Puthiyaveettil House,", "P.O. Peringottukara,", "Thrissur."],
           grand: [{ label: "Grandson of", lines: ["Mr. Abdul Rahiman (Late)", "& Mrs. Mariyabi Puthiyaveettil (Late)"] },
                   { label: "And", lines: ["Mr. Khalid (Late)", "& Mrs. Kadheeja Khalid Pokkakillath"] }] },

  ayahArabic: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
  ayahEnglish: "And among His signs is that He created for you partners from among yourselves, that you may find tranquility in them, and placed between you love and mercy.",
  ayahRef: "Qur’an 30:21",


  /* The Nikah is the main event. No time is shown. */
  nikah: {
    dateISO: "2027-01-17", dayName: "Sunday", dateLong: "Sunday, 17 January 2027",
    venue: "A H Regency", location: "Kanjirakod",
    mapsUrl: "https://maps.app.goo.gl/cUKJqzggBdAQgmGG8",   // Nikah location (A H Regency, Kanjirakod)
    countdownTarget: "2027-01-17T00:00:00+05:30"   // start of the day, IST
  },

  noGiftNote: "With warm regards, we kindly request that no gifts be brought. Your presence and prayers are the only blessing we seek.",

  /* “With Warm Regards” */
  regards: [
    { label: "", names: ["Nizam P.A. and Megabooth Family"] }
  ],

  memories: {
    title: "Written in Destiny", sub: "Two little hearts, one beautiful journey.",
    portrait: "assets/img/memories/childhood-portrait.webp",
    polaroid: "assets/img/memories/childhood-polaroid.webp",
    proposal: "assets/img/memories/childhood-proposal.webp"
  },

  inviteLine: "We cordially invite you to join us and bless the beginning of this beautiful journey.",
  dua: "May Allah bless them and unite them in goodness.",
  music: { src: "assets/music.mp3", volume: 0.35 },   // optional licensed mp3; button appears only if the file exists
  closingDate: "17 · 01 · 2027"
};
