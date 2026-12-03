// Each project's own page (Figma "D3-Single Work-…"), drawn by project.js.
// Everything is in Figma px on the 1440-wide frame, measured from the top of
// the page: a block is [x, y, w, h] with an optional background and the
// pictures inside it, each { src | video | fill, x, y, w, h } from the block's
// corner (r: turned that many degrees; fit / pos: how it fills its box; op:
// opacity). "Back to the top" sits 113 below the lowest block.
(() => {
  const W = "assets/work";

  // A turned picture: Figma gives the box it fills once turned (ox, oy, ow, oh)
  // and its own size (w, h); it turns about its middle.
  const turned = (ox, oy, ow, oh, w, h, r, more) =>
    ({ x: ox + (ow - w) / 2, y: oy + (oh - h) / 2, w, h, r, ...more });

  // Wander & Wonder's 6 × 5 grid of 155px photos, 175 apart, column by column:
  // [file, x, y, w, h] of the photo inside its square.
  const wwGrid = [
    [["dsc06688", -90, 0, 275, 155], ["mg4211", -22, 0, 232, 155], ["mg4193", -12, 0, 232, 155], ["mg3994", -38, 0, 232, 155], ["dsc06721", -66, 0, 276, 155]],
    [["mg4182", -44, 0, 232, 155], ["mg4206", -46, 0, 232, 155], ["mg4192", -77, 0, 232, 155], ["mg4002", -41, 0, 232, 155], ["mg4168", -66, 0, 232, 155]],
    [["mg4202", -38, 0, 232, 155], ["mg4018", -44, 0, 232, 155], ["dsc06813", -122, -49, 390, 219], ["mg3997", -38, 0, 232, 155], ["dsc06711", -101, 0, 276, 155]],
    [["mg3968", -39, 0, 232, 155], ["dsc06723", -78, 0, 276, 155], ["mg4149", -80, -37, 298, 199], ["dsc06699", -121, 0, 276, 155], ["dsc06696", -60, 0, 276, 155]],
    [["mg4139", -32, 0, 232, 155], ["dsc06833", -77, 0, 276, 155], ["mg4155", -45, 0, 232, 155], ["dscf7072", -33, 0, 276, 155], ["mg3993", -38, 0, 232, 155]],
    [["mg4136", -38, 0, 232, 155], ["dsc06791", -65, 0, 276, 155], ["mg4145", -40, 0, 232, 155], ["dsc06832", -76, 0, 276, 155], ["mg4093", -82, -47, 320, 213]],
  ].flatMap((col, c) => col.map(([f, x, y, w, h], r) =>
    ({ at: [380 + c * 175, 1206 + r * 175, 155, 155], items: [{ src: `${W}/wander-wonder/${f}.jpg`, x, y, w, h }] })));

  window.projectPages = {
    "suwan-kiri": {
      name: "Suwan Kiri", year: 2025, type: "Visual Identity", backTop: 103,
      body: ["Suwan Kiri is a visual identity for a national park inspired by Khao Yai National Park in Thailand. The design draws on the park's most iconic wildlife and plants, such as the great hornbill, and turns them into a family of simple, recognizable illustrations. These elements are used across the park, from signage and maps to information boards and souvenir stamps, to create a consistent identity that makes the park more engaging and memorable for visitors."],
      blocks: [
        { at: [380, 172, 1030, 576], bg: "#eee", items: [
          { video: "assets/suwan-kiri.mp4", x: -32, y: -20, w: 1094, h: 615 },
        ] },
        { at: [380, 768, 1030, 1359], bg: "#000", items: [
          { src: `${W}/suwan-kiri/price.jpg`, x: 75, y: 65, w: 449, h: 279 },
          { src: `${W}/suwan-kiri/ticket-09.jpg`, x: 75, y: 392, w: 104, h: 320 },
          { src: `${W}/suwan-kiri/ticket-06.jpg`, x: 190, y: 392, w: 104, h: 320 },
          { src: `${W}/suwan-kiri/ticket-03.jpg`, x: 305, y: 392, w: 104, h: 320 },
          { src: `${W}/suwan-kiri/ticket-05.jpg`, x: 420, y: 392, w: 104, h: 320 },
          { src: `${W}/suwan-kiri/animal-2.png`, x: 602, y: 52, w: 359, h: 254 },
          { src: `${W}/suwan-kiri/animal-1.png`, x: 602, y: 259, w: 358, h: 254 },
          { src: `${W}/suwan-kiri/animal-3.png`, x: 603, y: 478, w: 359, h: 254 },
          turned(564.58, 905.35, 155.462, 206.722, 148.965, 201.979, 1.87, { src: `${W}/suwan-kiri/stamp-1.png` }),
          { src: `${W}/suwan-kiri/stamp-2.png`, x: 334, y: 957, w: 149, h: 202 },
          turned(108, 1038, 162.236, 211.853, 149.202, 202.449, 3.78, { src: `${W}/suwan-kiri/stamp-3.png` }),
          turned(785.11, 1014.76, 182.004, 224.928, 149, 202, 10.06, { src: `${W}/suwan-kiri/stamp-4.png` }),
          { src: `${W}/suwan-kiri/stamp-5.png`, x: 806, y: 855, w: 156, h: 111 },
          turned(519, 1159, 168.248, 127.583, 157, 111, 6.31, { src: `${W}/suwan-kiri/stamp-6.png` }),
          turned(67, 855, 170.049, 130.391, 157, 111, -7.44, { src: `${W}/suwan-kiri/stamp-7.png` }),
        ] },
        { at: [380, 2147, 505, 348], items: [{ src: `${W}/suwan-kiri/dsc09244.jpg`, x: -30, y: -8, w: 566, h: 377 }] },
        { at: [905, 2147, 505, 348], items: [{ src: `${W}/suwan-kiri/dsc09239.jpg`, x: -23, y: -35, w: 574, h: 383 }] },
        { at: [380, 2515, 680, 482], items: [
          turned(-65, -26, 796.879, 534.419, 529.886, 793.86, -89.67, { src: `${W}/suwan-kiri/leaflet-3282.jpg` }),
        ] },
        { at: [1080, 2512, 330, 482], clip: false, items: [
          turned(0, 3, 330, 482, 482, 330, -90, { src: `${W}/suwan-kiri/leaflet-3294.jpg`, pos: "bottom" }),
        ] },
        { at: [380, 3017, 330, 298], items: [{ src: `${W}/suwan-kiri/signage.jpg`, x: -27, y: 0, w: 397, h: 298 }] },
        { at: [730, 3017, 680, 298], items: [{ src: `${W}/suwan-kiri/flower-board.jpg`, x: -84, y: -143, w: 856, h: 642 }] },
      ],
    },

    "trok-ngo": {
      name: "Trok & Ngo", title: "Trok & Ngo (Unofficial)", year: 2026, type: "Visual Identity",
      body: ["Trok & Ngõ is a project by Neighbor Dudes, hosted in Hanoi, Vietnam. It's a community activity hub that brings together food trucks, workshops, DJ sets and a market in one place. The event takes place across four venues around Hanoi"],
      collaborators: ["Nicha Chinnapong", "Manamon Vorarat"],
      blocks: [
        { at: [380, 156, 1030, 540], items: [{ video: "assets/trok-ngo.mp4", x: 0, y: 0, w: 1030, h: 540 }] },
        { at: [380, 716, 505, 538], items: [{ src: `${W}/trok-ngo/logo-59.jpg`, x: -351, y: -54, w: 1158, h: 652 }] },
        { at: [905, 716, 505, 538], items: [
          { src: `${W}/trok-ngo/social.jpg`, x: 0, y: -47, w: 505, h: 632 },
          { src: `${W}/trok-ngo/place.png`, x: -49, y: -96, w: 1184, h: 666 },
        ] },
        { at: [380, 1273, 330, 356], bg: "#000", items: [{ src: `${W}/trok-ngo/hanoi.png`, x: -128, y: 13, w: 585, h: 329 }] },
        { at: [730, 1274, 680, 356], bg: "#000", items: [
          { video: `${W}/trok-ngo/visual-elements.mp4`, x: 81, y: 32, w: 518.705, h: 292.086 },
        ] },
      ],
    },

    "werdinsel": {
      name: "Werdinsel", year: 2026, type: "Visual Identity", backTop: 103,
      body: ["A visual identity for Werdinsel, an island in Zurich. The \"W\" logotype doubles as a lower-body silhouette, and the island's different areas are expressed through the clothing people wear there, creating a playful and adaptable identity system."],
      blocks: [
        { at: [380, 156, 1030, 576], items: [{ src: `${W}/werdinsel/cover.jpg`, x: 0, y: -2, w: 1030, h: 579 }] },
        { at: [380, 747, 1030, 1071], bg: "#000", items: [] },
        { at: [555, 802, 680, 961], items: [{ src: `${W}/werdinsel/guideline.jpg`, x: -4.09, y: -0.2, w: 687.234, h: 972 }] },
        { at: [380, 1838, 1030, 602], bg: "#000", items: [
          { video: `${W}/werdinsel/poster.mp4`, x: 342, y: 43, w: 346, h: 515 },
        ] },
        { at: [380, 2460, 505, 715], items: [{ src: `${W}/werdinsel/a3-1.jpg`, x: 0, y: 0, w: 505, h: 715 }] },
        { at: [905, 2460, 505, 715], items: [{ src: `${W}/werdinsel/a3-2.jpg`, x: 0, y: 0, w: 505, h: 715 }] },
      ],
    },

    "wander-wonder": {
      name: "Wander & Wonder", year: 2026, type: "Graphics",
      body: ["Wander & Wonder is an activity flip book designed for visitors to Benjasiri Park in Bangkok. It invites people to take a break from their screens and reconnect with their surroundings. As they walk through the park, the book guides them through simple observation games that encourage them to slow down, look closely and notice the details around them."],
      collaborators: ["Nicha Chinnapong", "Nichcha Tingthanatikul"],
      blocks: [
        { at: [380, 156, 1030, 540], items: [
          { src: `${W}/wander-wonder/hero.jpg`, x: -14, y: -82, w: 1181, h: 665 },
          { src: "assets/cards/wander-wonder-logo.png", x: -120.47, y: -74.73, w: 481, h: 271, fit: "fill" },
        ] },
        { at: [380, 716, 1030, 470], bg: "#000", items: [
          { video: `${W}/wander-wonder/flip.mp4`, x: 47, y: 69, w: 935, h: 331 },
        ] },
        ...wwGrid,
      ],
    },

    "chubiacorallium": {
      name: "Chubiacorallium", year: 2026, type: "Installation",
      body: ["An interactive installation inspired by the coral reefs of Raja Ampat. Two enlarged corals, one bleaching and one regrowing from its remains, show the reef's fragile yet resilient life cycle. Visitors step inside a rattan-and-fabric structure that filters light into a calm, sheltered space."],
      collaborators: ["Nutchaya Kanjanpituk", "Nichcha Tingthanatikul", "Nicha Chinnapong", "Nantagarn Aumphin", "Isabella Erika Schmalzbauer"],
      blocks: [
        { at: [380, 156, 1030, 576], items: [{ src: `${W}/chubiacorallium/img3797.jpg`, x: -36, y: 0, w: 1154.824, h: 866 }] },
        { at: [380, 752, 505, 724.824], items: [{ src: `${W}/chubiacorallium/c13.jpg`, x: -1, y: -35, w: 507, h: 760 }] },
        { at: [905, 753, 505, 352], items: [{ src: `${W}/chubiacorallium/c9.jpg`, x: -32, y: -14, w: 568, h: 379 }] },
        { at: [905, 1125, 505, 352], items: [
          { src: `${W}/chubiacorallium/c22.jpg`, x: -32.61, y: -1.66, w: 568.911, h: 379.32 },
          turned(-72.17, -38.25, 649.076, 443.107, 636.94, 424.678, 1.67, { src: `${W}/chubiacorallium/c8.jpg` }),
        ] },
        { at: [379, 1497, 330, 453], items: [{ src: `${W}/chubiacorallium/c22.jpg`, x: -109, y: 0, w: 680, h: 453 }] },
        { at: [730, 1497, 330, 453], items: [{ src: `${W}/chubiacorallium/c18.jpg`, x: -14, y: -42, w: 358, h: 537 }] },
        { at: [1080, 1497, 330, 453], items: [{ src: `${W}/chubiacorallium/c20.jpg`, x: -61, y: -3, w: 689, h: 459 }] },
        { at: [380, 1970, 1030, 453], items: [{ src: `${W}/chubiacorallium/c16.jpg`, x: -229, y: -227, w: 1455, h: 970 }] },
      ],
    },

    "cycle-of-circle": {
      name: "Cycle of Circle", year: 2026, type: "Motion",
      body: ["Cycle of Circle is a motion piece that explores movement, camera motion and texture using basic shapes and a limited color palette. By keeping the visual elements simple, the work focuses attention on how form and rhythm can create interest on their own."],
      blocks: [
        { at: [380, 156, 1030, 540], items: [
          { src: `${W}/cycle-of-circle/background.jpg`, x: 0, y: -204, w: 1030, h: 1030 },
          { video: `${W}/cycle-of-circle/empty-house.mp4`, x: 245, y: 0, w: 540, h: 540 },
        ] },
        { at: [380, 716, 1030, 698], items: [
          { src: `${W}/cycle-of-circle/background.jpg`, x: 0, y: -25, w: 1030, h: 1030 },
          { src: `${W}/cycle-of-circle/asset-5.png`, x: 92, y: 72, w: 216, h: 216 },
          { src: `${W}/cycle-of-circle/asset-4.png`, x: 709, y: 85, w: 130, h: 130 },
          { src: `${W}/cycle-of-circle/asset-3.png`, x: 379, y: 228, w: 274, h: 274 },
          { src: `${W}/cycle-of-circle/asset-2.png`, x: 724, y: 379, w: 229, h: 245 },
          { src: `${W}/cycle-of-circle/asset-1.png`, x: 178, y: 490, w: 130, h: 130 },
        ] },
        { at: [380, 1433, 330, 330], bg: "#fff", items: [{ video: `${W}/cycle-of-circle/riso-2.mp4`, x: 0, y: 0, w: 330, h: 330 }] },
        { at: [730, 1433, 330, 330], bg: "#fff", items: [{ video: "assets/cycle-of-circle.mp4", x: 0, y: 0, w: 330, h: 330 }] },
        { at: [1080, 1433, 330, 330], bg: "#fff", items: [{ video: `${W}/cycle-of-circle/riso-4.mp4`, x: 0, y: 0, w: 330, h: 330 }] },
      ],
    },

    "beautifools": {
      name: "Beautifools", year: 2026, type: "Illustration/Website/Motion",
      body: [
        "\"Aesthetic clinics in Thailand are profiting from teenage girls by creating toxic beauty standards that push them toward unnecessary procedures.\"",
        "A campaign against aesthetic clinics in Thailand that profit from teenage girls' insecurities by making cosmetic procedures seem normal and labelling natural features as \"problems\" to fix.",
      ],
      blocks: [
        { at: [381, 169, 1029, 542], items: [
          { src: `${W}/beautifools/hero-bg.svg`, x: -4, y: -85, w: 1038, h: 711, fit: "fill" },
          { src: `${W}/beautifools/texture.png`, x: -4.01, y: -2.98, w: 1038.06, h: 628.99, fit: "fill", r: 180, op: 0.1 },
          { video: `${W}/beautifools/hero.mp4`, x: -117, y: -66, w: 1264, h: 711 },
        ] },
        { at: [380, 731, 505, 715], items: [{ src: `${W}/beautifools/poster-2.jpg`, x: 0, y: 0, w: 509, h: 720 }] },
        { at: [906, 731, 505, 715], items: [{ src: `${W}/beautifools/poster-3.jpg`, x: 0, y: 0, w: 506, h: 716 }] },
        { at: [380, 1466, 505, 715], items: [{ src: `${W}/beautifools/poster-4.jpg`, x: 0, y: -1, w: 506, h: 716 }] },
        { at: [906, 1466, 504, 715], items: [{ src: `${W}/beautifools/artboard-4.jpg`, x: 0, y: -1, w: 506, h: 716 }] },
        { at: [382, 2206, 1030, 542], bg: "#000", items: [
          { video: `${W}/beautifools/clinic.mp4`, poster: `${W}/beautifools/clinic.png`, x: 89, y: 31, w: 852, h: 479 },
        ] },
        { at: [382, 2768, 1030, 542], bg: "#000", items: [
          { video: `${W}/beautifools/website.mp4`, x: 88, y: 31, w: 854, h: 480 },
        ] },
        { at: [382, 3330, 1030, 542], bg: "#000", items: [{ src: `${W}/beautifools/phone.jpg`, x: 160, y: 34, w: 710, h: 473 }] },
      ],
    },

    "passage": {
      name: "Passage Upon the Sea", year: 2026, type: "Website/Graphics",
      body: ["Passage Upon the Sea is a Khon performance by CommDe 16, created in collaboration with the Kukrit Institute's Performing Arts Center. The performance tells its story by combining the characters' gestures, movements and emotions with technology and contemporary art media, offering a new way to experience traditional Khon."],
      blocks: [
        { at: [381, 169, 1029, 542], items: [
          { src: `${W}/passage/guideline.jpg`, x: 0, y: -15, w: 1029, h: 579 },
          { src: `${W}/passage/logo.png`, x: -121, y: -83, w: 1271, h: 715 },
        ] },
        { at: [381, 731, 505, 337], items: [{ src: `${W}/passage/dsc00677.jpg`, x: 0, y: 0, w: 505, h: 337 }] },
        { at: [381, 1088, 505, 337], items: [{ src: `${W}/passage/dsc00500.jpg`, x: -14, y: -9, w: 520.627, h: 347 }] },
        { at: [381, 1445, 505, 337], items: [{ src: `${W}/passage/dsc1387.jpg`, x: -98, y: -45, w: 674, h: 450 }] },
        { at: [906, 1445, 505, 337], items: [{ src: `${W}/passage/dsc1297.jpg`, x: -17, y: -13, w: 526, h: 351 }] },
        { at: [905, 731, 505, 694], items: [{ src: `${W}/passage/dsc00516.jpg`, x: 0, y: -64, w: 505, h: 758 }] },
        { at: [381, 1802, 679, 449], items: [{ src: `${W}/passage/dsc00179.jpg`, x: -37, y: 0, w: 716, h: 477 }] },
        { at: [1080, 1802, 330, 449], items: [{ src: `${W}/passage/dsc00756.jpg`, x: -147, y: -22, w: 706.672, h: 471 }] },
        { at: [380, 2271, 1030, 1091], bg: "#000", items: [
          { src: `${W}/passage/artboard-4.png`, x: 757, y: 40, w: 214, h: 321, fit: "fill" },
          { src: `${W}/passage/artboard-3.png`, x: 524, y: 40, w: 214, h: 321 },
          { src: `${W}/passage/artboard-2.png`, x: 292, y: 40, w: 213, h: 321, fit: "fill" },
          { src: `${W}/passage/artboard-1.jpg`, x: 60, y: 40, w: 213, h: 319 },
          { fill: "#fff", x: 541, y: 393, w: 413, h: 646 },
          { fill: "#fff", x: 75, y: 393, w: 413, h: 646 },
          { src: `${W}/passage/photobooth-1.png`, x: 59, y: 379, w: 446, h: 669 },
          { src: `${W}/passage/photobooth-2.png`, x: 525, y: 381, w: 446, h: 670 },
        ] },
        { at: [380, 3382, 1030, 448], items: [{ video: `${W}/passage/khon-guideline.mp4`, x: 0, y: 0, w: 1030, h: 448 }] },
      ],
    },

    "fish-builder": {
      name: "Fish Builder", year: 2026, type: "Craft",
      body: ["A hand-carved rubber stamp set that lets people design their own fish. Each stamp is a simple shape, such as a circle, a line, a curve or a fin, that can be combined and layered in different ways. With just a few pieces, users can create endless variations of fish, which encourages creativity, play and personal expression."],
      blocks: [
        { at: [380, 156, 1030, 648], items: [
          { video: "assets/fish-builder.mp4", x: 0, y: 0, w: 1030, h: 648, fit: "contain" },
        ] },
        { at: [380, 824, 1030, 698], items: [{ src: `${W}/fish-builder/dsc09201.jpg`, x: -57, y: -32, w: 1144, h: 762 }] },
        { at: [380, 1542, 1030, 698], items: [{ src: `${W}/fish-builder/dsc09210.jpg`, x: -193, y: -118, w: 1223, h: 816 }] },
      ],
    },

    "imagine": {
      name: "Imagine", year: 2025, type: "Craft",
      body: ["A poster designed for the Bangkok Children's Museum under the theme of imagination. It invites viewers to look beyond reality and explore creative possibilities."],
      blocks: [
        { at: [381, 169, 1029, 542], bg: "#000", items: [{ src: `${W}/imagine/poster.jpg`, x: 350, y: 38, w: 330, h: 466 }] },
        { at: [380, 731, 1030, 542], bg: "#000", items: [
          { video: `${W}/imagine/elements.mp4`, x: 97, y: 36, w: 836, h: 470 },
        ] },
      ],
    },

    "commbain": {
      name: "Commbain", year: 2025, type: "Exhibition",
      body: ["Commba-in (Combine) is an exhibition by CommDe 16 that explores the diverse culture of Seoul through the idea of coexistence. It looks at how contrasting elements, such as tradition and modernity, function and form, and order and chaos, come together in harmony, much like the interwoven strands of a Korean knot."],
      blocks: [
        { at: [381, 169, 1029, 542], items: [{ src: `${W}/commbain/dsc1409.jpg`, x: -11, y: -54, w: 1040, h: 665 }] },
        { at: [381, 731, 1029, 542], items: [{ src: `${W}/commbain/dsc1521.jpg`, x: 0, y: -72, w: 1029, h: 686 }] },
        { at: [381, 1293, 679, 542], items: [{ src: `${W}/commbain/dsc1536.jpg`, x: -38, y: 0, w: 813, h: 542 }] },
        { at: [1080, 1293, 330, 542], items: [{ src: `${W}/commbain/dsc1605.jpg`, x: -274, y: 0, w: 856, h: 570 }] },
        { at: [381, 1855, 447, 542], items: [{ src: `${W}/commbain/dsc1479.jpg`, x: 0, y: -94, w: 474, h: 710 }] },
        { at: [847, 1855, 563, 542], items: [{ src: `${W}/commbain/dsc1418.jpg`, x: -124, y: 0, w: 812, h: 541 }] },
        { at: [381, 2417, 1029, 542], items: [{ src: `${W}/commbain/dsc1659.jpg`, x: 0, y: -114, w: 1030, h: 732 }] },
      ],
    },

    "early-ripe": {
      name: "Early ripe, Early rotten", year: 2026, type: "Installation",
      body: ["An interactive installation about patience and natural growth. Light and sound follow a fruit crop's growth stages, which pause whenever visitors step too close and resume only when they give it space, showing that life flourishes when we wait rather than rush."],
      collaborators: ["Thanapan Tiratatri", "Nantagarn Aumphin"],
      blocks: [
        { at: [380, 156, 1030, 580], items: [{ src: `${W}/early-ripe/hero.jpg`, x: 0, y: 0, w: 1030, h: 580 }] },
        { at: [380, 756, 505, 698], items: [{ src: `${W}/early-ripe/lamps.jpg`, x: -66, y: -182, w: 608, h: 1081 }] },
        { at: [905, 756, 505, 552], items: [{ src: `${W}/early-ripe/night.jpg`, x: -43, y: -153, w: 565, h: 1004 }] },
        { at: [905, 1328, 505, 584], items: [
          turned(-29, -181, 550.017, 813.898, 536.738, 805.107, 0.95, { src: `${W}/early-ripe/img9996.jpg` }),
        ] },
        { at: [380, 1474, 505, 438.399], items: [{ src: `${W}/early-ripe/display-49.jpg`, x: -228, y: -424.67, w: 994.142, h: 1325.523 }] },
        { at: [380, 1932, 1030, 572], items: [{ src: `${W}/early-ripe/group.jpg`, x: -17, y: -124, w: 1047, h: 696 }] },
      ],
    },

    "cloudprint": {
      name: "Cloudprint", year: 2026, type: "Website/Graphics",
      body: ["An awareness website about transportation emissions, where users compare the carbon footprint of different vehicles and calculate their weekly emissions from how they travel."],
      blocks: [
        { at: [381, 169, 1029, 542], bg: "#fdcdca", items: [
          { src: `${W}/cloudprint/logo.svg`, x: 112.5, y: 197, w: 804, h: 148, fit: "fill" },
        ] },
        { at: [381, 731, 1029, 542], bg: "#000", items: [
          { video: `${W}/cloudprint/website.mp4`, x: 157, y: 45, w: 716, h: 453 },
        ] },
      ],
    },

    // Figma shows a video in the top frame; until it's in the site this is
    // the still that was there before.
    "backyard": {
      name: "Backyard", year: 2025, type: "3D",
      body: ["A 3D animation inspired by Art Nouveau, using curved lines, organic forms and floral motifs to create a stylized garden scene that feels both mysterious and elegant."],
      blocks: [
        { at: [381, 169, 1029, 542], items: [{ src: `${W}/backyard/hero.jpg`, x: 0, y: 0, w: 1029, h: 542 }] },
        { at: [380, 731, 1030, 542], bg: "#fff", items: [{ src: `${W}/backyard/0548.jpg`, x: 0, y: 0, w: 1030, h: 580 }] },
        { at: [380, 1293, 330, 284], items: [{ src: `${W}/backyard/flower-2.jpg`, x: -93, y: 0, w: 505, h: 284 }] },
        { at: [730, 1293, 330, 284], items: [{ src: `${W}/backyard/flower-3.jpg`, x: -236, y: -69, w: 672, h: 378 }] },
        { at: [1080, 1293, 330, 284], items: [{ src: `${W}/backyard/mini-flower.jpg`, x: -104, y: -18, w: 569, h: 320 }] },
      ],
    },
  };
})();
