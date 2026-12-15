/* =====================================================================
   LIFE MIX PROSHOT: site configuration
   ---------------------------------------------------------------------
   This is the only file you need to edit for routine updates.
   Keep every value inside "quotes" and keep the comma at the line end.
   An empty value ("") is safe: the site shows a short Turkish notice
   instead of opening a broken link.
   ===================================================================== */

window.LIFEMIX_CONFIG = {

  /* 1. PRODUCT VIDEOS: full Instagram Reel address for each product
        Example format: "https://www.instagram.com/reel/XXXXXXXXXXX/"  */
  videos: {
    sparkVideoUrl:   "",
    rubyVideoUrl:    "",
    bloomVideoUrl:   "",
    goldVideoUrl:    "",
    morningVideoUrl: ""
  },

  /* 2. COMPANY CONTACT AND SOCIAL MEDIA
        whatsappNumber: international format, e.g. "90XXXXXXXXXX"
        (spaces, "+" and a leading 0 are cleaned up automatically)     */
  contact: {
    whatsappNumber:  "",
    whatsappMessage: "Merhaba, LIFE MIX PROSHOT ürünleri hakkında bilgi almak istiyorum.",
    instagramUrl:    "",
    facebookUrl:     "",
    websiteUrl:      ""
  },

  /* 3. CAROUSEL TIMING, in milliseconds (1000 = 1 second)             */
  carousel: {
    slideDuration:      5000,
    transitionDuration: 700
  },

  /* 4. NOTICES shown while a link is still empty                      */
  messages: {
    videoSoon:    "Ürün videomuz çok yakında yayında!",
    whatsappSoon: "İletişim bilgilerimiz çok yakında güncellenecektir.",
    socialSoon:   "Bu bağlantı çok yakında yayında!"
  },

  /* 5. PRODUCTS, in display order. The first one opens the page.
        theme.deep / mid / accent : the brand palette of the product
        theme.onAccent            : text colour on the accent button
        theme.tint                : light accent for text on dark
        theme.light               : where the ambient light falls (x, y) */
  products: [
    {
      id: "spark",
      name: "SPARK SHOT",
      tagline: "Ferahlığın Kıvılcımı",
      ingredients: "Elma, limon, zencefil, kakule, karanfil ve karabiber.",
      image: "assets/images/spark.webp",
      videoKey: "sparkVideoUrl",
      theme: { deep: "#142A0C", mid: "#416C16", accent: "#D6AD23", onAccent: "#142A0C", tint: "#F0D26A", light: ["72%", "16%"] }
    },
    {
      id: "ruby",
      name: "RUBY SHOT",
      tagline: "Kırmızının Cesur Tadı",
      ingredients: "Greyfurt, nar, zencefil, pancar ve karabiber.",
      image: "assets/images/ruby.webp",
      videoKey: "rubyVideoUrl",
      theme: { deep: "#260307", mid: "#730B1C", accent: "#BD2339", onAccent: "#FFFFFF", tint: "#FFA3AD", light: ["24%", "22%"] }
    },
    {
      id: "bloom",
      name: "BLOOM SHOT",
      tagline: "Doğadan Gelen Uyum",
      ingredients: "Zencefil, papatya, lavanta, ıhlamur, tarçın, karabiber ve bal.",
      image: "assets/images/bloom.webp",
      videoKey: "bloomVideoUrl",
      theme: { deep: "#251331", mid: "#70417F", accent: "#D3A65C", onAccent: "#251331", tint: "#F0CE93", light: ["60%", "34%"] }
    },
    {
      id: "gold",
      name: "GOLD SHOT",
      tagline: "İki Lezzet, Altın Bir Buluşma",
      ingredients: "Zencefil ve bal.",
      image: "assets/images/gold.webp",
      videoKey: "goldVideoUrl",
      theme: { deep: "#392005", mid: "#9F5C0D", accent: "#E6B133", onAccent: "#392005", tint: "#FFD87A", light: ["34%", "12%"] }
    },
    {
      id: "morning",
      name: "MORNING SHOT",
      tagline: "Güne Güçlü Bir Tatla Başla",
      ingredients: "Zencefil, kakule ve kahve.",
      image: "assets/images/morning.webp",
      videoKey: "morningVideoUrl",
      theme: { deep: "#1E1009", mid: "#65351A", accent: "#AD6D32", onAccent: "#120803", tint: "#EDB57F", light: ["80%", "30%"] }
    }
  ]
};
