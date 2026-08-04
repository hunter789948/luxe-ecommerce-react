const products = [
  {
    id: 1,

    name: "Midnight Silk Slip Dress",

    subtitle: "Emerald / Obsidian",

    category: "Dresses",

    badge: "New Arrival",

    price: 320,

    rating: 4.9,

    reviews: 138,

    stock: 14,

    sku: "LUXE001",

    image1:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBWWvBeU8nfZ_MPVWfL2YY4oDYOJpE_PcQFmEYoNVqNvN0rjByPgwpoyWiqYkuZyhpaV1FSta_l5UGJE6BSZzmPvHBTQN5LcpCh42jgTgQM-6073P8oTofA7PWQ6ObXsA0gH7DyL60BksoNigtJeuddQZ2a3UfVPa2todRG0qoQfRjydnQjN9pYD8jsPSAAVbAxlkMyErHaPz6LkUoKxb-OI452w39ATOnjnuzppvUDBGLF4XrMNaGi3THXIiPtczrh3rx543kWIzk",

    image2:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDUKhepUkCvZCcvri0kUlkv7JijVH3th-MPLhhm-9VZH69tWEcF1Kv3U-lbNJC8Lio5AoBXX9D-IjdnXS6wSJDVs5-hfcYUKESb8nN3ra3oIbd4OL8opH7tLKscWvvidN7hKd-vVLpa8U9CT1tnlNOISNor_4PYf654-chG6ArByBI5B7dPG3KJGqBWrnJAZDSFHed-WccsSplDM7P7lJVhQZQ27Y9q-y2z0IUnb7d1WUyWFzMkb4PFfGAVX0XAWt46DiMl7UKIUDc",

    image3:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBWWvBeU8nfZ_MPVWfL2YY4oDYOJpE_PcQFmEYoNVqNvN0rjByPgwpoyWiqYkuZyhpaV1FSta_l5UGJE6BSZzmPvHBTQN5LcpCh42jgTgQM-6073P8oTofA7PWQ6ObXsA0gH7DyL60BksoNigtJeuddQZ2a3UfVPa2todRG0qoQfRjydnQjN9pYD8jsPSAAVbAxlkMyErHaPz6LkUoKxb-OI452w39ATOnjnuzppvUDBGLF4XrMNaGi3THXIiPtczrh3rx543kWIzk",

    image4:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDUKhepUkCvZCcvri0kUlkv7JijVH3th-MPLhhm-9VZH69tWEcF1Kv3U-lbNJC8Lio5AoBXX9D-IjdnXS6wSJDVs5-hfcYUKESb8nN3ra3oIbd4OL8opH7tLKscWvvidN7hKd-vVLpa8U9CT1tnlNOISNor_4PYf654-chG6ArByBI5B7dPG3KJGqBWrnJAZDSFHed-WccsSplDM7P7lJVhQZQ27Y9q-y2z0IUnb7d1WUyWFzMkb4PFfGAVX0XAWt46DiMl7UKIUDc",

    colors: ["Emerald", "Obsidian"],

    sizes: ["XS", "S", "M", "L", "XL"],

    description:
      "A luxurious silk slip dress crafted with premium fabric and a timeless silhouette. Designed for elegant evenings while remaining effortlessly wearable for modern everyday luxury."
  },

  {
    id: 2,

    name: "Heritage Cashmere Coat",

    subtitle: "Camel / Sand",

    category: "Outerwear",

    badge: "Best Seller",

    price: 850,

    rating: 5.0,

    reviews: 219,

    stock: 9,

    sku: "LUXE002",

    image1:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC7adtR1qraLYbwEBPwYAPGbuaavRcFJkB2of2cw_WEhTfa6rfMYeh2CLe4sETvHZp2mVAi335j3wgqvGnfNz4_XIxXaFCr9lw89Qn8OpdLUaW8Bt616an3w1XwVAQ84ttxkC6LXjKv-K3ItOHWIGRAH7mArpYdpnBIBMqFCd6IVSdZYoZdxHifErxgTQiA4K8gohB2vkNi05xrv_syXGQZHmvlrsascC8PBIVh1Pi4oSlD_4XjB-2JrSjI-C9a6fOI_zHzrnY3aL4",

    image2:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCLS25CApAymcVABdq0_GEzOczG7bDT-UrT-20gZ8y8ECyfLfUmJHHYN-Wy_DnmQWnj6el9m_ZOc4D99LSgKaMA_D3W8Tg8_neN33oLW5S6igkt24HgsRusv30vLu5ezpT3Ckp_Ss98823Bw27dyXXg2X3IpIrC8t4k-GrhdU-Yxdqiaw_ceBAhsFVukouYnEeydaeycw71tNm4-vR0b9EoBWZ9MyL0h2zsCX1KINgHTGnuMgeosD-bKfgZ4ZiPqXOPfQxT4He8coo",

    image3:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC7adtR1qraLYbwEBPwYAPGbuaavRcFJkB2of2cw_WEhTfa6rfMYeh2CLe4sETvHZp2mVAi335j3wgqvGnfNz4_XIxXaFCr9lw89Qn8OpdLUaW8Bt616an3w1XwVAQ84ttxkC6LXjKv-K3ItOHWIGRAH7mArpYdpnBIBMqFCd6IVSdZYoZdxHifErxgTQiA4K8gohB2vkNi05xrv_syXGQZHmvlrsascC8PBIVh1Pi4oSlD_4XjB-2JrSjI-C9a6fOI_zHzrnY3aL4",

    image4:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCLS25CApAymcVABdq0_GEzOczG7bDT-UrT-20gZ8y8ECyfLfUmJHHYN-Wy_DnmQWnj6el9m_ZOc4D99LSgKaMA_D3W8Tg8_neN33oLW5S6igkt24HgsRusv30vLu5ezpT3Ckp_Ss98823Bw27dyXXg2X3IpIrC8t4k-GrhdU-Yxdqiaw_ceBAhsFVukouYnEeydaeycw71tNm4-vR0b9EoBWZ9MyL0h2zsCX1KINgHTGnuMgeosD-bKfgZ4ZiPqXOPfQxT4He8coo",

    colors: ["Camel", "Sand"],

    sizes: ["S", "M", "L", "XL"],

    description:
      "A structured Italian cashmere overcoat with clean tailoring, luxurious warmth, and timeless elegance. Designed as a signature investment piece for every premium wardrobe."
  },

    {
    id: 3,

    name: "Obsidian Chelsea Boot",

    subtitle: "Matte Black / Polished",

    category: "Footwear",

    badge: "Trending",

    price: 450,

    rating: 4.8,

    reviews: 164,

    stock: 18,

    sku: "LUXE003",

    image1:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBuqyt2tmrNQMTf18GnwTzJ5xicc7oyWSOB8hL6WGe_5fSEUQIu1l_8oS3oACl-7DZKqc85XFq3XGuXmxMUXoXPnzS7iK05CMkbhr_FkrjXhYnKfNmALZvyeTCY5pPmvbGOU8Hajx-lVe84BNTncb7SYBGH2PnVMWHh6jiaRCgFReecXF1GKPAz_Uwp6MDkebiGBwXmCmP2gU9Xr2M863DkmOFiJVgda_Jd-u5MfXChIko2KQiJY7_7qJWfJChXQMANhv2oaUpbDU8",

    image2:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD_Y73hTfwCdgZVyeqa0sC_4_khQ3gafAwXa8sFPWmbis-ywGAY5Drfvgn3sRGvQXYFrPYM20lgnw5g-L7R8RKUpwK83lzTU9S8ITJlZHo3PQiaHkD-16zX7UZbtEX8NEWU3WId_5iS_bNeH8XrkFdqAw2c9ccU1Oy2_YuAiUwv72R83kbME-O_8J1jKAym3PcCabCVvZkUbY2DuFHtoF9nKJpFN9pG55hRjlP8i3d8SBM8vk8Eqp-0isZyOdgEKqswvpPsSsbiPOs",

    image3:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBuqyt2tmrNQMTf18GnwTzJ5xicc7oyWSOB8hL6WGe_5fSEUQIu1l_8oS3oACl-7DZKqc85XFq3XGuXmxMUXoXPnzS7iK05CMkbhr_FkrjXhYnKfNmALZvyeTCY5pPmvbGOU8Hajx-lVe84BNTncb7SYBGH2PnVMWHh6jiaRCgFReecXF1GKPAz_Uwp6MDkebiGBwXmCmP2gU9Xr2M863DkmOFiJVgda_Jd-u5MfXChIko2KQiJY7_7qJWfJChXQMANhv2oaUpbDU8",

    image4:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD_Y73hTfwCdgZVyeqa0sC_4_khQ3gafAwXa8sFPWmbis-ywGAY5Drfvgn3sRGvQXYFrPYM20lgnw5g-L7R8RKUpwK83lzTU9S8ITJlZHo3PQiaHkD-16zX7UZbtEX8NEWU3WId_5iS_bNeH8XrkFdqAw2c9ccU1Oy2_YuAiUwv72R83kbME-O_8J1jKAym3PcCabCVvZkUbY2DuFHtoF9nKJpFN9pG55hRjlP8i3d8SBM8vk8Eqp-0isZyOdgEKqswvpPsSsbiPOs",

    colors: ["Matte Black", "Polished"],

    sizes: ["39", "40", "41", "42", "43", "44"],

    description:
      "Premium handcrafted Chelsea boots made from polished leather with elastic side panels and a refined silhouette. Designed for everyday luxury and exceptional comfort."
  },

  {
    id: 4,

    name: "Coastal Linen Shirt",

    subtitle: "Pure White / Bone",

    category: "Shirts",

    badge: "Summer",

    price: 160,

    rating: 4.7,

    reviews: 112,

    stock: 25,

    sku: "LUXE004",

    image1:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDXNs0b6bCz_g3gpkQxBPlb9-bsZW_BKx8jLdPsCsicxgVOetbcdpQL_YhK5B8F80bDCioElnHw-b9ZSjVnNOHYjJPn6OuVCN17Z32RlVKxIi8LioaKrTCqc6qYuXVF4N8DHeGHLZ__LZa7GtoJ3oEICpCp2vXaG8mfiq7gyqMurmRkoLm0nlTy1_LzmOWZpiqWGUaFk6-PBJf2-ti7Uru73Ot2LeNfbPQPolYoUsBb86a7FaTLz_yyNhP-5pQvHH_mhUXRWaiPTb0",

    image2:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAJ5Y3CacvGzYdAHyisvSVVwsgxc6jOwzzLq-8CwAXH116l6ppd0rNA8Ff_LV1swWsBtvBo3zEY8OtEFxPDTN3E5RwlOtNDAbq-mVRj5HXu6b7XjohuoCbMFc0PKvHg2nQBtIVLI2qCGHnqRp5PJKWfC7GpvtS5bP1fHyG3GwKUExFRsRzaDbbLU-0zPHBP2UXoGS_sUPVLpuuSqb8IQglelPFHAFc2vqW4nwk5TQhh2aPTworjJVUjeQYTwutXzEBtheDGPMUMX8o",

    image3:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDXNs0b6bCz_g3gpkQxBPlb9-bsZW_BKx8jLdPsCsicxgVOetbcdpQL_YhK5B8F80bDCioElnHw-b9ZSjVnNOHYjJPn6OuVCN17Z32RlVKxIi8LioaKrTCqc6qYuXVF4N8DHeGHLZ__LZa7GtoJ3oEICpCp2vXaG8mfiq7gyqMurmRkoLm0nlTy1_LzmOWZpiqWGUaFk6-PBJf2-ti7Uru73Ot2LeNfbPQPolYoUsBb86a7FaTLz_yyNhP-5pQvHH_mhUXRWaiPTb0",

    image4:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAJ5Y3CacvGzYdAHyisvSVVwsgxc6jOwzzLq-8CwAXH116l6ppd0rNA8Ff_LV1swWsBtvBo3zEY8OtEFxPDTN3E5RwlOtNDAbq-mVRj5HXu6b7XjohuoCbMFc0PKvHg2nQBtIVLI2qCGHnqRp5PJKWfC7GpvtS5bP1fHyG3GwKUExFRsRzaDbbLU-0zPHBP2UXoGS_sUPVLpuuSqb8IQglelPFHAFc2vqW4nwk5TQhh2aPTworjJVUjeQYTwutXzEBtheDGPMUMX8o",

    colors: ["Pure White", "Bone"],

    sizes: ["S", "M", "L", "XL"],

    description:
      "A lightweight European linen shirt offering breathable comfort and timeless style. Perfect for warm-weather occasions with a relaxed premium fit."
  },

    {
    id: 5,

    name: "Prism Gold Link",

    subtitle: "24k Gold Plated",

    category: "Jewelry",

    badge: "Luxury",

    price: 1200,

    rating: 5.0,

    reviews: 86,

    stock: 6,

    sku: "LUXE005",

    image1:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDEy6t8DI1Op0mJTk6tQImZXl24VULMoqG6AIx1D5EopbJE-HaEvvut-yCQxzggkPPeFhsPHv2QpntwI4wnZkjcVXoQqYP_M9FnUL3bdZtKkmzc2NhCNbsboQo_c6eSja6SYgxqwhDXKNwWMQzKaDk7Fu5KrZjSB8mbmPPUtuep_ZYwHIR0JQQodsvgsz_M4XXPhBawUJg2LONm4lGyHuu3mcRYj9Qslc3IzxUh7ByBKqRi2GqrWoR3cc240KK00l-Q7pgVr_6ZkPE",

    image2:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDeyFsHdvNToUSOcc6FpYKMRyHuZODeB_n0TCY-JuI0scrsbuiKasBctk7WzjpbMa5tTlw9XuD-9FYojwCvT5N88TgGAYQIpuxb0_TUUYeN9pReE8lfEMi_OLbRRtn3QXVrB4hqLVU0ssNYwOCGzbJnBCNUBRjTXyBEKssoFzEj81lHTewqO3GogH9Cop3cad5hsITV-ydgmFEWWcOtXm93AWD_ps6lOgpYv-HKct4NtFruPCsjM-tSYxNEnZdeeJm7PZeDfAHzCQw",

    image3:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDEy6t8DI1Op0mJTk6tQImZXl24VULMoqG6AIx1D5EopbJE-HaEvvut-yCQxzggkPPeFhsPHv2QpntwI4wnZkjcVXoQqYP_M9FnUL3bdZtKkmzc2NhCNbsboQo_c6eSja6SYgxqwhDXKNwWMQzKaDk7Fu5KrZjSB8mbmPPUtuep_ZYwHIR0JQQodsvgsz_M4XXPhBawUJg2LONm4lGyHuu3mcRYj9Qslc3IzxUh7ByBKqRi2GqrWoR3cc240KK00l-Q7pgVr_6ZkPE",

    image4:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDeyFsHdvNToUSOcc6FpYKMRyHuZODeB_n0TCY-JuI0scrsbuiKasBctk7WzjpbMa5tTlw9XuD-9FYojwCvT5N88TgGAYQIpuxb0_TUUYeN9pReE8lfEMi_OLbRRtn3QXVrB4hqLVU0ssNYwOCGzbJnBCNUBRjTXyBEKssoFzEj81lHTewqO3GogH9Cop3cad5hsITV-ydgmFEWWcOtXm93AWD_ps6lOgpYv-HKct4NtFruPCsjM-tSYxNEnZdeeJm7PZeDfAHzCQw",

    colors: ["24k Gold"],

    sizes: ["One Size"],

    description:
      "A sculptural 24k gold-plated link necklace featuring a bold contemporary design. Crafted to elevate both formal tailoring and modern everyday luxury."
  },

  {
    id: 6,

    name: "Archival Leather Tote",

    subtitle: "Forest / Moss",

    category: "Bags",

    badge: "Editor's Pick",

    price: 580,

    rating: 4.9,

    reviews: 124,

    stock: 11,

    sku: "LUXE006",

    image1:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDVSLJ-HBWJEqHRuIVxpBMsxgk2DuCjDRX7upjIgzRiNB3IZkXLd9BUbgVCMYfFxr8d1ehhzGAEkFkRY8-khUe9YTtBhxUGl6KUhq5yFaXn3Ls5f0POeNu0YWM_5W59hQVh27efNxecpL5tVthnQfzDq1M4exdwTVXrWbblAWfUQlZf2PAB0wpXo1kg5VB4fL5cqMkf2KwMmCkLhyKv9BKc-XjpuvFC_nDY4oX9zhBXDOyzuQ2RrDUPVR3WYk8yIRJ3aQuUK4XAA1g",

    image2:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAmmWbHIAVYsMe0oGLWRoZKLyR5YlbyTg4aU8D6_y1KWyTxK63Q8DOA0mGmWSX9WoMU_dFgyewuXbgfccZH6I40RK9Ux1_A1fcsrgIVDYVugKrBkUmYvB_iaOhQBsRouSSCZFSvbJBp5DO4pH3s6UVqxDOvHcfCm9-z7xwJcNJ_HdCrwCdjLgeerMKdEP7wzT4aMK6_6Jpw4JUFM0aoVbOwptpD1ZIn0RoYCNaqPxIJr00wYDemv8TiR_SaF7sDT9soWyXUd4-X-pY",

    image3:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDVSLJ-HBWJEqHRuIVxpBMsxgk2DuCjDRX7upjIgzRiNB3IZkXLd9BUbgVCMYfFxr8d1ehhzGAEkFkRY8-khUe9YTtBhxUGl6KUhq5yFaXn3Ls5f0POeNu0YWM_5W59hQVh27efNxecpL5tVthnQfzDq1M4exdwTVXrWbblAWfUQlZf2PAB0wpXo1kg5VB4fL5cqMkf2KwMmCkLhyKv9BKc-XjpuvFC_nDY4oX9zhBXDOyzuQ2RrDUPVR3WYk8yIRJ3aQuUK4XAA1g",

    image4:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAmmWbHIAVYsMe0oGLWRoZKLyR5YlbyTg4aU8D6_y1KWyTxK63Q8DOA0mGmWSX9WoMU_dFgyewuXbgfccZH6I40RK9Ux1_A1fcsrgIVDYVugKrBkUmYvB_iaOhQBsRouSSCZFSvbJBp5DO4pH3s6UVqxDOvHcfCm9-z7xwJcNJ_HdCrwCdjLgeerMKdEP7wzT4aMK6_6Jpw4JUFM0aoVbOwptpD1ZIn0RoYCNaqPxIJr00wYDemv8TiR_SaF7sDT9soWyXUd4-X-pY",

    colors: ["Forest", "Moss"],

    sizes: ["One Size"],

    description:
      "A premium structured leather tote handcrafted from full-grain leather. Spacious enough for daily essentials while maintaining a clean architectural silhouette."
  }
];

export default products;