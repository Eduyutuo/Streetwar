const inventory=[
{group:'A',category:'Jordan Retro 9',name:'Air Jordan 9 Retro OG “Space Jam”',sizes:'36–38 / 40–42',price:1200,audience:'Unisex',image:'real/jordan-9.webp',source:'https://www.nike.com/mx/launch/t/air-jordan-9-retro-og-white-and-black'},
{group:'A',category:'Jordan Retro 3',name:'Air Jordan 3 Retro “Play Your Way”',sizes:'36–41',price:790,audience:'Unisex',image:'galleries/2-1.jpg',source:'https://www.nike.com/launch/t/air-jordan-3-hall-of-fame'},
{group:'A',category:'Jordan Hybrid / Otros',name:'Jordan Max Aura Black / Black / Gym Red',sizes:'39–42',price:685,audience:'Hombre',image:'products/max-aura-black-gym-red.jpg',source:'https://novelship.com/air-jordan-max-aura-black-infrared'},
{group:'A',category:'Nike Air Max',name:'Nike Air Max 95 White / Pink / Brown',sizes:'37–39',price:695,audience:'Mujer',image:'real/air-max-95.webp',source:'https://stockx.com/es-us/nike-air-max-95-cuban-link-velvet-brown-w'},
{group:'A',category:'Nike Flight Legacy',name:'Nike Flight Legacy Black / White',sizes:'39–41',price:500,audience:'Hombre',image:'real/flight-legacy.webp',source:'https://stockx.com/nike-flight-legacy-black-white'},
{group:'A',category:'Nike Air Max',name:'Nike Air Max Command Premium Light Taupe',sizes:'40–42',price:695,audience:'Hombre',image:'',source:'https://www.nike.com/jp/en/t/air-max-command-womens-shoes-JfvPvR'},
{group:'A',category:'Nike Air Max',name:'Nike Air Max Correlate Black / White / Grey',sizes:'36–41',price:450,audience:'Unisex',image:'',source:'https://www.nike.com/il/t/air-max-correlate-shoes-sZmWR6'},
{group:'B',category:'Jordan Hybrid / Otros',name:'Jordan Son of Mars Low White / Red / Black',sizes:'39–41',price:700,audience:'Hombre',image:'real/son-of-mars.webp',source:'https://www.shopwss.com/products/580603_101'},
{group:'B',category:'Nike Air Force 1',name:'Nike Air Force 1 ’07 Black / White / Orange Peel',sizes:'36–38 / 39–42',price:584,audience:'Unisex',image:'',source:'https://www.nike.com/es/t/air-force-1-07-zapatillas-hombre-CcXoUHU9/IX6731-010'},
{group:'B',category:'Nike Air Force 1',name:'Nike Air Force 1 ’07 WNBA 30th Anniversary',sizes:'36–40',price:595,audience:'Unisex',image:'',source:'https://www.nike.com/w/complete-the-wnba-fan-look-shoes-4cbgmzom6bzy7ok'},
{group:'B',category:'Nike Air Force 1',name:'Nike Air Force 1 ’07 LV8 “Mexico”',sizes:'39–41',price:595,audience:'Hombre',image:'',source:'https://www.nike.com/mx/t/tenis-para-hombre-nike-air-force-1-07-lv8-mkYmss6V'},
{group:'B',category:'Nike Diamond / DT / Griffey',name:'Nike Air Griffey Max 1',sizes:'39–42',price:650,audience:'Hombre',image:'real/griffey-max-1.webp',source:'https://www.shiekh.com/nike-air-griffey-max-1-white-black-fresh-water.html'},
{group:'B',category:'Air Jordan 1 Low',name:'Air Jordan 1 Low Summit White / Black',sizes:'36–42',price:584,audience:'Unisex',image:'',source:'https://www.nike.com/mx/w/air-jordan-1-low-260d2z37eefz4foky'},
{group:'B',category:'Nike Air Force 1',name:'Nike Air Force 1 Blanco / Negro',sizes:'37–40',price:413,audience:'Mujer',image:'products/air-force-1-white-black.jpeg',source:'https://www.nike.com/mx/w/air-force-1-1ef98z2eqihz5sj3yzom6b'},
{group:'C',category:'Jordan Retro 4',name:'Air Jordan 4 x J Balvin “Amazonas”',sizes:'40–42',price:1300,audience:'Hombre',image:'real/jordan-4-amazonas.webp',source:'https://www.nike.com/mx/launch/t/air-jordan-4-j-balvin-amazonas'},
{group:'C',category:'Jordan Retro 1',name:'Air Jordan 1 High OG “Shattered Backboard”',sizes:'39–42',price:740,audience:'Hombre',image:'products/jordan-1-shattered-backboard.webp',source:'https://www.nike.com/mx/w/air-jordan-1-zapatillas-aj85gzy7ok'},
{group:'C',category:'Jordan Retro 4',name:'Air Jordan 4 Retro “Tour Yellow”',sizes:'36–38 / 40–42',price:1100,audience:'Unisex',image:'',source:'https://www.nike.com/mx/w/jordan-jordan-4-37eefz6ymx6zcsxjzy7ok'},
{group:'C',category:'Jordan Hybrid / Otros',name:'Jordan Max Aura Black / White',sizes:'39–42',price:685,audience:'Hombre',image:'',source:'https://novelship.com/air-jordan-max-aura-black-infrared'},
{group:'C',category:'Jordan Retro 1',name:'Air Jordan 1 Mid SE Black / Gold / Pink',sizes:'35–38',price:514,audience:'Mujer',image:'products/jordan-1-mid-pinksicle.jpg',source:'https://www.nike.com/mx/w/air-jordan-1-zapatillas-aj85gzy7ok'},
{group:'C',category:'Jordan Retro 3',name:'Air Jordan 3 Retro GS “Spring Flowers”',sizes:'35–39',price:617,audience:'Mujer',image:'',source:'https://www.nike.com/mx/w/jordan-calzado-37eefz98pddzj5jwzy7ok'},
{group:'C',category:'Nike Air Max',name:'Nike Air Max Correlate White / New Green / Bright Mango / Black',sizes:'35–38',price:583,audience:'Mujer',image:'',source:'https://www.nike.com/il/t/air-max-correlate-shoes-sZmWR6'},
{group:'D',category:'Jordan 6 Rings',name:'Jordan 6 Rings White / University Red / Black',sizes:'36–38 / 39–42',price:686,audience:'Unisex',image:'real/jordan-6-rings.webp',source:'https://www.shoepalace.com/products/jordan-322992-164-6-rings-mens-basketball-shoes-white-varsity-red-black'},
{group:'D',category:'Nike Diamond / DT / Griffey',name:'Nike Air Diamond Turf II',sizes:'36–38 / 39–42',price:583,audience:'Unisex',image:'real/diamond-turf.webp',source:'https://www.dtlr.com/products/nike-air-diamond-turf-ii-prime-red-mf-red-hq2631-600'},
{group:'D',category:'Nike Diamond / DT / Griffey',name:'Nike Air DT Max ’96 Low White / Metallic',sizes:'36–42',price:686,audience:'Unisex',image:'products/air-dt-max-96-low.webp',source:'https://www.nike.com/mx/w/calzado-1v79xz3r09wz9hh0lzy7ok'},
{group:'D',category:'Nike Basketball / Performance',name:'Nike Zoom LeBron NXXT Gen “Black Wolf Grey”',sizes:'40 / 40.5',price:630,audience:'Hombre',image:'',source:'https://www.nike.com/t/lebron-nxxt-gen-basketball-shoes-55g4w1/DR8784-004'},
{group:'D',category:'Jordan Hybrid / Otros',name:'Air Jordan Access “Black Gym Red”',sizes:'40–42',price:583,audience:'Hombre',image:'real/jordan-access.webp',source:'https://item.rakuten.co.jp/limited-edt/ar3762-001/'},
{group:'D',category:'Nike Air Force 1',name:'Nike Air Force 1 ’07 Light British Tan / Sail / Hemp / Metallic Gold',sizes:'36–39',price:685,audience:'Mujer',image:'products/air-force-1-light-british-tan.webp',source:'https://www.nike.com/mx/w/air-force-1-1ef98z2eqihz5sj3yzom6b'},
{group:'D',category:'Nike Air Max',name:'Nike Air Max Bolt',sizes:'36–39',price:411,audience:'Mujer',image:'',source:'https://www.nike.com/mx/w/calzado-1v79xz3r09wz9hh0lzy7ok'},
{group:'E',category:'Jordan Hybrid / Otros',name:'Jordan Lift Off White / Black / Wolf Grey',sizes:'40–42',price:650,audience:'Hombre',image:'real/jordan-lift-off.webp',source:'https://stockx.com/air-jordan-lift-off-white'},
{group:'E',category:'Jordan Retro 3',name:'Air Jordan 3 Retro “Pure Money”',sizes:'36–40',price:650,audience:'Unisex',image:'products/jordan-3-pure-money.webp',source:'https://www.nike.com/mx/w/jordan-calzado-37eefz98pddzj5jwzy7ok'},
{group:'E',category:'Air Jordan 1 Low',name:'Air Jordan 1 Low “Shattered Backboard Alternate”',sizes:'36–41',price:584,audience:'Unisex',image:'galleries/31-1.webp',source:'https://www.topsandbottomsusa.com/products/jordan-mens-air-jordan-1-low-shattered-backboard-alternate-shoes-553558-081'},
{group:'E',category:'Air Jordan 1 Low',name:'Air Jordan 1 Low “Inner Beast”',sizes:'35–37',price:514,audience:'Mujer',image:'',source:'https://www.nike.com/mx/w/air-jordan-1-low-260d2z37eefz4foky'},
{group:'E',category:'Nike Basketball',name:'Nike LeBron Witness 9',sizes:'40–41',price:360,audience:'Hombre',image:'',source:'https://www.nike.com/t/lebron-witness-9-basketball-shoes-h9SkAFPT'},
{group:'E',category:'Nike Air Force 1',name:'Nike Air Force 1 Rust Pink / Metallic Red',sizes:'36–38',price:446,audience:'Mujer',image:'products/air-force-1-rust-pink.webp',source:'https://www.nike.com/w/complete-the-wnba-fan-look-shoes-4cbgmzom6bzy7ok'},
{group:'E',category:'Nike Shox',name:'Nike Shox R4 College Grey / Volt',sizes:'35–38',price:514,audience:'Unisex',image:'products/shox-r4-college-grey.jpg',source:'https://www.nike.com/mx/w/calzado-1v79xz3r09wz9hh0lzy7ok'},
{group:'F',category:'Jordan Retro 5',name:'Air Jordan 5 Retro “Halloween”',sizes:'36–38 / 39–41',price:1100,audience:'Unisex',image:'',sku:'HQ7980-001',source:'http://nike.com.pe/air-jordan-5-retro-haloween-zapatillas-para-hombre/hq7978-001/11112211015.html',note:'No tomar en cuenta la última imagen. Poner fondo blanco.'},
{group:'F',category:'Jordan Retro 4',name:'Air Jordan 4 Retro “Flight Club”',sizes:'36–38 / 40–43',price:1200,audience:'Unisex',image:'',sku:'IM4026-100',source:'https://www.ebay.com/itm/287072006055',note:'No tomar en cuenta las últimas 4 imágenes.'},
{group:'F',category:'Jordan Retro 4',name:'Air Jordan 4 Retro “She’s A Star”',sizes:'36–37.5 / 36–38',price:620,audience:'Mujer',image:'',sku:'IO2829-600',source:'https://thesolesupplier.co.uk/release-dates/nike/air-jordan-4/air-jordan-4-retro-gs-shes-a-star/',note:''},
{group:'F',category:'Jordan 1',name:'Air Jordan 1 Mid SE Black / Opti Yellow / Silver',sizes:'36–38',price:483,audience:'Mujer',image:'',sku:'IV6811-001',source:'https://www.bbbranded.com/products/y-air-jordan-1-mid-se-iv6811-001',note:''},
{group:'F',category:'Jordan Hybrid / Otros',name:'Jordan Son Of Mars Low Rojo Pasión / Neblina Gris / White / Black',sizes:'39–41',price:586,audience:'Hombre',image:'',sku:'IR0519-600',source:'https://www.nike.com.pe/air-jordan-4-retro-zapatillas-para-hombre/fq8138-600/11084881021.html',note:''},
{group:'F',category:'Air Jordan 1 Low',name:'Air Jordan 1 Retro Low OG “Banned”',sizes:'36–38 / 37–38',price:446,audience:'Unisex',image:'',sku:'IW6277-001',source:'https://www.shiekh.com/jordan-grade-school-air-jordan-1-low-og-black-red-iw6277-001.html',note:''},
{group:'F',category:'Jordan Hybrid / Otros',name:'Jordan Son Of Mars Low Black / University Red',sizes:'39–42',price:690,audience:'Hombre',image:'',sku:'IR0519-003',source:'https://www.kickscrew.com/products/gs-air-jordan-son-of-mars-low-black-university-red-ir0519-003',note:''},
{group:'G',category:'Jordan Hybrid / Otros',name:'Jordan Max Aura Cool Grey / Gym Red / Black / White',sizes:'38–40',price:689,audience:'Hombre',image:'',sku:'AQ9214-012',source:'https://zapatos.es/p/zapatos-nike-jordan-max-aura-gs-aq9214-012-cool-grey-gym-red-black-white',note:''},
{group:'G',category:'Nike Air Force 1',name:'Nike Air Force 1 ’07 Premium “Flowers”',sizes:'36–39',price:620,audience:'Mujer',image:'',sku:'IB6644-001',source:'https://skstore.eu/en/nike-air-force-1-07-premium-black-shoes.html',note:''},
{group:'G',category:'Nike Air Force 1',name:'Nike Air Force 1 Obsidiana / Azul Difuso / Perla Suave / Aluminio',sizes:'36–39',price:517,audience:'Mujer',image:'',sku:'IM6969-451',source:'https://www.nike.com/us/es/t/tenis-para-ninos-grandes-nike-air-force-1-3JNSvS/IM6969-451',note:'Poner fondo blanco.'},
{group:'G',category:'Jordan Retro 1',name:'Air Jordan 1 Mid SE “Space Jam”',sizes:'40–43',price:827,audience:'Unisex',image:'productos/IX6374-001/01-lateral.webp',sku:'IX6374-001',source:'https://stockx.com/air-jordan-1-mid-se-space-jam-air-bugs',note:''},
{group:'G',category:'Air Jordan 1 Low',name:'Air Jordan 1 Retro Low OG “Chicago”',sizes:'37–40',price:480,audience:'Unisex',image:'productos/HQ6999-600/01-lateral.webp',sku:'HQ6999-600',source:'https://stockx.com/air-jordan-1-retro-low-og-chicago-2025',note:''},
{group:'G',category:'Air Jordan 1 Low',name:'Air Jordan 1 Low SE “Magic Ball”',sizes:'40–42',price:761,audience:'Unisex',image:'productos/IX6375-001/01-lateral.webp',sku:'IX6375-001',source:'https://stockx.com/air-jordan-1-low-se-space-jam-magic-ball',note:''},
{group:'G',category:'Jordan Retro 14',name:'Air Jordan 14 Retro “Forest Green”',sizes:'40–42',price:1050,audience:'Unisex',image:'productos/487471-300/01-lateral.webp',sku:'487471-300',source:'https://stockx.com/air-jordan-14-retro-white-forest-green-2026',note:''},
{group:'H',category:'Air Jordan 1 Low',name:'Air Jordan 1 Low Method Of Make',sizes:'35.5–38',price:619,audience:'Mujer',image:'productos/HQ2186-100/01-lateral.webp',sku:'HQ2186-100',source:'https://stockx.com/air-jordan-1-low-method-of-make-legend-light-brown-womens',note:''},
{group:'H',category:'Nike Air Force 1',name:'Nike Air Force 1 Low “What The LA”',sizes:'40–41',price:1137,audience:'Hombre',image:'productos/CT1117-100/01-lateral.webp',sku:'CT1117-100',source:'https://stockx.com/nike-air-force-1-low-what-the-la',note:''},
{group:'H',category:'Jordan Retro 4',name:'Air Jordan 4 Retro “Toro Bravo”',sizes:'40–42',price:964,audience:'Hombre',image:'productos/FQ8138-600/01-lateral.webp',sku:'FQ8138-600',source:'https://stockx.com/air-jordan-4-retro-toro-bravo-2026',note:''},
{group:'H',category:'Jordan Retro 4',name:'Air Jordan 4 Retro OG Nigel Sylvester “Brick After Brick”',sizes:'40–42',price:1300,audience:'Hombre',image:'productos/IQ8055-100/01-lateral.webp',sku:'IQ8055-100',source:'https://stockx.com/air-jordan-4-retro-og-nigel-sylvester-brick-after-brick',note:''},
{group:'H',category:'Jordan Retro 4',name:'Air Jordan 4 Retro “Lakers”',sizes:'40–42',price:1200,audience:'Hombre',image:'productos/FV5029-500/01-lateral.webp',sku:'FV5029-500',source:'https://stockx.com/air-jordan-4-retro-lakers',note:''},
{group:'H',category:'Jordan Retro 1',name:'Air Jordan 1 Retro Low OG SP Travis Scott “Medium Olive”',sizes:'40–42',price:3445,audience:'Hombre',image:'productos/DM7866-200/01-lateral.webp',sku:'DM7866-200',source:'https://stockx.com/air-jordan-1-retro-low-og-sp-travis-scott-medium-olive',note:''},
{group:'H',category:'Jordan Retro 4',name:'Air Jordan 4 Retro “Lakers” GS',sizes:'38–39',price:689,audience:'Unisex',image:'productos/IB4171-500/01-lateral.webp',sku:'IB4171-500',source:'https://stockx.com/air-jordan-4-retro-lakers-gs',note:''},
{group:'I',category:'Nike V5 RNR',name:'Nike V5 RNR “Game Day”',sizes:'37–40',price:520,audience:'Unisex',image:'productos/IV5728-657/01-lateral.webp',sku:'IV5728-657',source:'https://stockx.com/nike-v5-rnr-jackie-robinson-day',note:''},
{group:'I',category:'Nike V5 RNR',name:'Nike V5 RNR Womens',sizes:'35–39',price:482,audience:'Mujer',image:'productos/II6294-600/01-lateral.webp',sku:'II6294-600',source:'https://stockx.com/nike-air-max-90-premium-mixtape-side-a',note:''},
{group:'I',category:'Nike Air Force 1',name:'Nike Air Force 1 Low Retro Premium',sizes:'35–39',price:533,audience:'Mujer',image:'productos/IR0871-600/01-lateral.webp',sku:'IR0871-600',source:'https://stockx.com/nike-air-force-1-low-retro-premium-ribbon-lace-hydrogen-blue-womens',note:''},
{group:'I',category:'Nike Air Force 1',name:'Nike Air Force 1 Low ’07 Premium “Iron Man”',sizes:'CONSULTAR',price:null,audience:'Unisex',image:'productos/IX8058-687/01-lateral.webp',sku:'IX8058-687',source:'https://stockx.com/nike-air-force-1-low-07-premium-patent-gym-red-bright-ceramic',note:''},
{group:'I',category:'Jordan Jumpman',name:'Air Jordan Jumpman Jack TR Travis Scott x Chase B',sizes:'CONSULTAR',price:null,audience:'Unisex',image:'productos/IH7971-001/01-lateral.webp',sku:'IH7971-001',source:'https://stockx.com/air-jordan-jumpman-jack-tr-travis-scott-x-chase-b-black-night-silver',note:''},
{group:'I',category:'Jordan Retro 3',name:'Air Jordan 3 Retro “True Blue”',sizes:'CONSULTAR',price:null,audience:'Unisex',image:'productos/IF4396-104/01-lateral.webp',sku:'IF4396-104',source:'https://stockx.com/air-jordan-3-retro-true-blue-2026',note:''},
{group:'I',category:'Jordan Retro 3',name:'Air Jordan 3 Retro “True Blue” GS',sizes:'CONSULTAR',price:null,audience:'Unisex',image:'productos/DM0967-104/01-lateral.webp',sku:'DM0967-104',source:'https://stockx.com/air-jordan-3-retro-true-blue-2026-gs',note:''},
{group:'J',category:'Jordan Retro 4',name:'Air Jordan 4 Retro OG “Bred”',sizes:'CONSULTAR',price:null,audience:'Unisex',image:'productos/IX8180-001/01-lateral.webp',sku:'IX8180-001',source:'https://stockx.com/air-jordan-4-retro-og-bred-2026',note:''},
{group:'J',category:'Nike Air Force 1',name:'Nike Air Force 1 Low ’07 Premium “Black Patent”',sizes:'CONSULTAR',price:null,audience:'Unisex',image:'productos/IX4857-001/01-lateral.webp',sku:'IX4857-001',source:'https://stockx.com/nike-air-force-1-low-07-premium-black-patent',note:''},
{group:'J',category:'Jordan Hybrid / Otros',name:'Jordan Son Of Mars Low “Grey Cement”',sizes:'CONSULTAR',price:null,audience:'Unisex',image:'productos/580603-006/01-lateral.webp',sku:'580603-006',source:'https://stockx.com/air-jordan-son-of-mars-low-grey-cement',note:''},
{group:'J',category:'Jordan Hybrid / Otros',name:'Jordan Son Of Mars Low “Black Cement”',sizes:'CONSULTAR',price:null,audience:'Unisex',image:'productos/IR0519-006/01-lateral.webp',sku:'IR0519-006',source:'https://stockx.com/jordan-son-of-mars-low-black-cement',note:''},
{group:'J',category:'Jordan Retro 3',name:'Air Jordan 3 Retro TEX “Lola Bunny”',sizes:'CONSULTAR',price:null,audience:'Mujer',image:'productos/IZ1694-600/01-lateral.webp',sku:'IZ1694-600',source:'https://stockx.com/air-jordan-3-retro-tex-starfish-womens',note:''},
{group:'J',category:'Nike Mind',name:'Nike Mind 001 “Black Chrome”',sizes:'36–43',price:null,audience:'Hombre',image:'productos/HQ4307-001/01-lateral.webp',sku:'HQ4307-001',source:'https://stockx.com/nike-mind-001-slide-black-chrome',note:''},
{group:'J',category:'Nike Mind',name:'Nike Mind 001 “Light Smoke Grey”',sizes:'36–43',price:null,audience:'Hombre',image:'productos/HQ4307-003/01-lateral.webp',sku:'HQ4307-003',source:'https://stockx.com/nike-mind-001-slide-light-smoke-grey',note:''},
{group:'K',category:'Nike Mind',name:'Nike Mind 001 “Black Chrome” Womens',sizes:'36–43',price:null,audience:'Mujer',image:'productos/HQ4309-001/01-lateral.webp',sku:'HQ4309-001',source:'https://stockx.com/nike-mind-001-slide-black-chrome-womens',note:''}
];
// Códigos, enlaces y observaciones tomados exclusivamente de SNKRS (1).xlsx.
const spreadsheetMetadata=[
  ['IX6180-100','https://samtabak.com/products/gs-air-jordan-9-retro-og-space-jam-ix6180-100',''],
  ['IO2076-100','https://samtabak.com/products/gs-air-jordan-3-retro-play-your-way-io2076-100',''],
  ['AQ9214-006','https://novelship.com/es-us/air-jordan-max-aura-black-gym-red-gs',''],
  ['HF7054-012','https://www.footy.com/p/nike-air-max-95-older-kids-shoes-grey/694a2a0f4f62009b36685a23/',''],
  ['BQ4212-002','https://www.goat.com/sneakers/flight-legacy-black-white-bq4212-002',''],
  ['694862-200','https://www.n-sport.net/lifestyle-patike/muske-patike-nike-air-max-command-20.html',''],
  ['511416-011','https://articulo.mercadolibre.com.pe/MPE-655050748-zapatillas-nike-air-max-correlate-black-white-511416-011--_JM',''],
  ['IR0519-101','https://www.nike.com.pe/jordan-son-of-mars-low-zapatillas-para-hombre/580603-101/11084738017.html','No tomar en cuenta la séptima ni la última imagen.'],
  ['IQ0205-100','https://www.nike.com/us/es/t/tenis-para-ninos-grandes-nike-air-force-1-XfzEDzQ5/IQ0205-100','Poner fondo blanco.'],
  ['IR1968-133','https://www.kickscrew.com/products/wmns-nike-air-force-1-low-wnba-30th-anniversary-ir1968-133',''],
  ['IR5896-030','https://www.headquarterstore.com/es/products/nike-air-force-1-mexico-ir5896-030',''],
  ['IV6222-410','https://reynoldsandsons.com/products/nike-air-griffey-max-1-hbcu-swingman-gs-iv6222-410',''],
  ['553560-045','https://simple.ripley.com.pe/zapatillas-nike-air-jordan-1-low-553560-045-ninos-pmp20001533854',''],
  ['CT3839-100','https://simple.ripley.com.pe/zapatillas-hombre-nike-urbanas-blanco-dh2987-101-court-vis-2025280147540','No tomar en cuenta las dos últimas imágenes.'],
  ['IW2872-700','https://cityjeans.com/products/mens-air-jordan-4-retro-x-j-balvin-amazonas-lemonade-multicolor-iw2872-700-iw2872-700',''],
  ['FD1437-008','https://www.futurevisions.pe/futurevisions-pe/product/80200745/zap-dz5485-201-air-jordan-1-re/80200765','No tomar en cuenta la segunda ni la última imagen.'],
  ['408452-102','https://cityjeans.com/products/big-kids-air-jordan-4-retro-tour-yellow-white-tour-yellow-dark-blue-grey-black-408452-102-408452-102',''],
  ['AQ9214-011','https://www.zakcret.gr/en/jordan-max-aura-aq9214-011-leyko-mayro',''],
  ['II1254-001','https://thesolesupplier.co.uk/release-dates/nike/air-jordan-1/air-jordan-1-mid-se-gs-world-tour-multi/',''],
  ['II0599-600','https://www.sneakersnstuff.com/products/jordan-air-jordan-3-retro-spring-flowers-big-kids-gs-ii0599-600','Poner fondo blanco.'],
  ['511417-136','https://www.nike.com.pe/nike-air-max-correlate-zapatillas-para-mujer/511417-136/10677147014.html',''],
  ['323419-164','https://www.kickscrew.com/products/gs-air-jordan-6-rings-white-varsity-red-black-323419-164',''],
  ['IR4727-100','https://www.bbbranded.com/products/y-nike-air-diamond-turf-ii-ir4727-100',''],
  ['IR4714-100','https://www.shiekh.com/nike-grade-school-air-dt-max-96-low-white-metallic-silver-white-ir4714-100.html','Poner fondo blanco. No tomar en cuenta la última imagen.'],
  ['DR8784-005','https://articulo.mercadolibre.com.pe/MPE-655104518-zapatillas-nike-zoom-lebron-nxxt-gen-urbano-dr8784-005--_JM','Poner fondo blanco.'],
  ['AR3762-001','https://tiendamia.com.pe/p/amz/b07slnlp6g/nike-zapatillas-hombre-air-force-1-07-lv8-zapatos',''],
  ['IV5197-201','http://bbbranded.com/products/w-nike-air-force-1-07-iv5197-201',''],
  ['CU4152-101','https://articulo.mercadolibre.com.pe/MPE-621254943-zapatilla-nike-air-max-bolt-urbano-original-cu4152101--_JM','Poner fondo blanco.'],
  ['AR4430-101','https://pe.ebay.com/b/Jordan-Lift-Off-White-Grey/15709/bn_7117641379',''],
  ['DM0967-111','https://noirfonce.eu/es-es/products/air-jordan-3-retro-pure-money-dm0967-111',''],
  ['553560-081','https://www.shiekh.com/jordan-grade-school-air-jordan-1-low-black-starfish-white-sail-553560-081.html',''],
  ['HV4775-001','https://www.kickscrew.com/products/gs-air-jordan-1-low-inner-beast-hv4775-001',''],
  ['HQ8034-700','https://www.nike.com.pe/lebron-witness%C2%A09-zapatillas-de-basquet/hq8034-700/11058724019.html','Poner fondo blanco.'],
  ['IQ0213-685','https://www.nike.com/t/air-force-1-big-kids-shoes-XfzEDzQ5/IQ0213-685','Poner fondo blanco.'],
  ['CW2626-008','https://www.footlocker.com/product/~/W2626008.html','Poner fondo blanco.']
];
spreadsheetMetadata.forEach(([sku,source,note],index)=>Object.assign(inventory[index],{sku,source,note}));
if(typeof sourceLinkPhotos!=='undefined'){
  Object.entries(sourceLinkPhotos).forEach(([index,photos])=>{
    if(photos.length)inventory[Number(index)].image=photos[0];
  });
}
const exclusiveProducts=new Set([
  'Air Jordan 9 Retro OG “Space Jam”',
  'Air Jordan 4 x J Balvin “Amazonas”',
  'Air Jordan 1 High OG “Shattered Backboard”',
  'Air Jordan 4 Retro “Tour Yellow”',
  'Air Jordan 3 Retro “Spring Flowers”',
  'Air Jordan 3 Retro “Pure Money”',
  'Air Jordan 1 Low “Shattered Backboard Alternate”',
  'Air Jordan 5 Retro “Halloween”',
  'Air Jordan 4 Retro “Flight Club”',
  'Air Jordan 4 Retro “She’s A Star”',
  'Air Jordan 1 Retro Low OG “Banned”'
]);
const sets={default:inventory,men:inventory.filter(p=>p.audience!=='Mujer'),women:inventory.filter(p=>p.audience!=='Hombre'),exclusive:inventory.filter(p=>exclusiveProducts.has(p.name)),kids:inventory.filter(p=>p.name.includes('GS')),sale:inventory.filter(p=>p.price!==null).sort((a,b)=>a.price-b.price).slice(0,8)};
const money=value=>window.RITMO_I18N ? window.RITMO_I18N.formatPrice(value) : (value===null?'CONSULTAR':`S/ ${value.toLocaleString('es-PE')}`);
const detailUrl=p=>`producto.html?id=${inventory.indexOf(p)}`;
document.dispatchEvent(new Event('inventoryready'));
const grid=document.querySelector('[data-products]');
if(grid){
  const key=grid.dataset.products||'default';
  const products=sets[key]||sets.default;
  const count=document.querySelector('#catalog-count-display')||(key==='default'?document.querySelector('.shop-section .title-row h1'):document.querySelector('.shop-section .title-row p'));
  const query=(new URLSearchParams(location.search).get('q')||'').trim();
  let currentActiveFilter = 'all';

  const audienceText = audience => {
    const t = (window.RITMO_I18N && window.RITMO_I18N.getT()) || null;
    if (!t) return audience==='Unisex'?'UNISEX':`PARA ${audience.toUpperCase()}`;
    if (audience === 'Unisex') return t.catalog.unisex;
    if (audience === 'Hombre') return t.catalog.forMen;
    if (audience === 'Mujer') return t.catalog.forWomen;
    return audience.toUpperCase();
  };

  const render=items=>{
    const t = (window.RITMO_I18N && window.RITMO_I18N.getT()) || null;
    const isEn = t && t.code === 'EN';
    const countSuffix = t ? t.catalog.countSuffix : 'MODELOS';
    const emptyMsg = t ? t.catalog.emptySearch : 'No encontramos modelos con esa búsqueda. Prueba con Jordan, Nike, Air Max o una talla.';
    const colorsText = count => isEn ? `${count} colors` : `${count} colores`;

    if(count) {
      count.innerHTML = `<span class="catalog-count-dot"></span> ${items.length} ${countSuffix}`;
    }

    const orderedItems = window.STREETWAR_3D_DEMO
      ? [...items].sort((a, b) => window.STREETWAR_3D_DEMO.getSortRank(inventory.indexOf(a)) - window.STREETWAR_3D_DEMO.getSortRank(inventory.indexOf(b)))
      : items;

    grid.innerHTML=orderedItems.length?orderedItems.map(p=>{
      const originalPrice = p.price ? Math.round(p.price * 1.35) : null;
      const formattedCurrent = money(p.price);
      const formattedOriginal = originalPrice ? money(originalPrice) : '';
      const pIndex = inventory.indexOf(p);
      const sourcePhotos = typeof sourceLinkPhotos!=='undefined' ? sourceLinkPhotos[pIndex] : null;
      const photos = (sourcePhotos || [p.image]).filter(Boolean).slice(0, 5);

      return `
        <article class="product" data-category="${p.category}" data-product-index="${pIndex}">
          <div class="product-media shoe">
            <!-- Badges superpuestos: descuento + exclusivo -->
            <div class="card-badges">
              ${originalPrice ? `<span class="badge-discount">-26%</span>` : (p.price === null ? `<span class="badge-consult">CONSULTAR</span>` : '')}
              ${exclusiveProducts.has(p.name) ? `<span class="badge-exclusive">EXCLUSIVO</span>` : ''}
              ${window.STREETWAR_3D_DEMO ? window.STREETWAR_3D_DEMO.getCardBadge(pIndex) : ''}
            </div>
            <a href="${detailUrl(p)}" style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;">
              <img class="main-card-img" src="assets/${photos[0]}?v=20261125-output-catalog" alt="${p.name}" loading="lazy">
            </a>
          </div>

          ${photos.length > 1 ? `
            <div class="product-thumbs-bar" aria-label="Ángulos y variantes">
              ${photos.map((photo, phIdx) => `
                <button type="button" class="product-thumb-item ${phIdx===0?'active':''}" data-thumb-src="assets/${photo}?v=20261125-output-catalog" aria-label="Vista ${phIdx+1}">
                  <img src="assets/${photo}?v=20261125-output-catalog" alt="">
                </button>
              `).join('')}
            </div>
          ` : ''}

          <div class="product-info-box">
            <div class="product-pricing-row">
              <div class="product-pricing">
                <span class="price-current${p.price === null ? ' no-price' : ''}">${formattedCurrent}</span>
                ${originalPrice ? `
                  <span class="price-original">${formattedOriginal}</span>
                ` : ''}
              </div>
              ${photos.length > 1 ? `
                <div class="product-thumbs-dots" aria-label="Variantes">
                  ${photos.map((photo, phIdx) => `
                    <button type="button" class="product-thumb-dot ${phIdx===0?'active':''}" data-thumb-src="assets/${photo}?v=20261125-output-catalog" aria-label="Variante ${phIdx+1}"></button>
                  `).join('')}
                </div>
              ` : ''}
            </div>

            <h3 class="product-title"><a href="${detailUrl(p)}">${p.name}</a></h3>
            <p class="product-category-text">${p.category}</p>
            <p class="product-angles-count">${photos.length > 1 ? colorsText(photos.length) + ' · ' : ''}${audienceText(p.audience)}</p>
            <div class="product-card-footer">
              <div class="product-shipping-badge">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
                ${isEn ? 'Free Shipping' : 'Envío Gratis'}
              </div>
              <span class="badge-new">${isEn ? 'NEW' : 'NUEVO'}</span>
            </div>
          </div>
        </article>
      `;
    }).join(''):`<p class="search-empty">${emptyMsg}</p>`;

    // Eventos para miniaturas y selector interactivo (cambio de foto principal)
    document.querySelectorAll('.product').forEach(card => {
      const mainImg = card.querySelector('.main-card-img');
      const thumbs = card.querySelectorAll('.product-thumb-item');
      const dots = card.querySelectorAll('.product-thumb-dot');

      const syncActive = (idx, src) => {
        thumbs.forEach((t, i) => t.classList.toggle('active', i === idx));
        dots.forEach((d, i) => d.classList.toggle('active', i === idx));
        if (mainImg && src) mainImg.src = src;
      };

      thumbs.forEach((thumb, idx) => {
        thumb.addEventListener('mouseenter', () => syncActive(idx, thumb.dataset.thumbSrc));
        thumb.addEventListener('click', e => {
          e.stopPropagation();
          syncActive(idx, thumb.dataset.thumbSrc);
        });
      });

      dots.forEach((dot, idx) => {
        dot.addEventListener('mouseenter', () => syncActive(idx, dot.dataset.thumbSrc));
        dot.addEventListener('click', e => {
          e.stopPropagation();
          syncActive(idx, dot.dataset.thumbSrc);
        });
      });
    });

  };
  const BRAND_LABELS = {
    'brand-jordan': 'JORDAN',
    'brand-nike': 'NIKE',
    'brand-air': 'NIKE AIR',
    'brand-airforce': 'AIR FORCE 1',
    'brand-airjordan': 'AIR JORDAN'
  };
  const updateSelectionLabel = t => {
    const selection = document.querySelector('.catalog-selection');
    if (!selection) return;
    if (t && t.filters[currentActiveFilter]) {
      selection.textContent = t.filters[currentActiveFilter];
    } else if (BRAND_LABELS[currentActiveFilter]) {
      selection.textContent = BRAND_LABELS[currentActiveFilter];
    }
  };
  const normalized=value=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const filterProducts=filter=>{
    if(filter==='all')return products;
    if(filter==='exclusive')return products.filter(p=>exclusiveProducts.has(p.name));
    if(filter==='kids')return products.filter(p=>p.name.includes('GS'));
    if(filter==='men')return products.filter(p=>p.audience!=='Mujer');
    if(filter==='women')return products.filter(p=>p.audience!=='Hombre');
    if(filter==='adult')return products.filter(p=>!p.name.includes('GS'));
    if(filter==='accessories'||filter==='shirts')return [];
    if(filter==='brand-jordan')return products.filter(p=>p.name.toLowerCase().includes('jordan')||p.category.toLowerCase().includes('jordan'));
    if(filter==='brand-nike')return products.filter(p=>p.name.toLowerCase().includes('nike')||p.category.toLowerCase().includes('nike')||(!p.name.toLowerCase().includes('jordan')&&!p.category.toLowerCase().includes('jordan')));
    if(filter==='brand-air')return products.filter(p=>p.name.toLowerCase().includes('air')||p.category.toLowerCase().includes('air'));
    if(filter==='brand-airforce')return products.filter(p=>p.name.toLowerCase().includes('force')||p.category.toLowerCase().includes('force'));
    if(filter==='brand-airjordan')return products.filter(p=>(p.name.toLowerCase().includes('jordan')||p.category.toLowerCase().includes('jordan'))&&(p.name.toLowerCase().includes('air')||p.category.toLowerCase().includes('air')));
    return products.filter(p=>filter==='Air Jordan'?p.category.includes('Jordan'):p.category.includes(filter));
  };
  if(query){
    const terms=normalized(query).split(/\s+/).filter(Boolean);
    const found=products.filter(product=>terms.every(term=>normalized(`${product.name} ${product.category} ${product.audience} ${product.sizes}`).includes(term)));
    const row=document.querySelector('.shop-section .title-row');
    if(row){const note=document.createElement('p');note.className='search-result-note';note.innerHTML=`Resultados para <strong>“${query.replace(/[<>&]/g,char=>({'<':'&lt;','>':'&gt;','&':'&amp;'}[char]))}”</strong>`;row.after(note)}
    render(found);
  }else render(products);

  const updateFiltersAndText=()=>{
    const t = (window.RITMO_I18N && window.RITMO_I18N.getT()) || null;
    if(!t) return;
    const sidebarTitle = document.querySelector('.catalog-sidebar p');
    if(sidebarTitle) sidebarTitle.textContent = t.code === 'EN' ? 'SECTIONS' : 'SECCIONES';

    const kicker = document.querySelector('.catalog-kicker');
    if(kicker) kicker.textContent = t.catalog.kicker;
    const catTitle = document.querySelector('.catalog-title');
    if(catTitle) catTitle.textContent = t.catalog.title;
    const intro = document.querySelector('.collection-intro');
    if(intro) intro.textContent = t.catalog.intro;

    const filterBtnLabels = {
      all: t.filters.all,
      exclusive: t.filters.exclusive,
      kids: t.filters.kids,
      men: t.filters.men,
      women: t.filters.women,
      adult: t.filters.adult,
      accessories: t.code === 'EN' ? 'ACCESSORIES' : 'ACCESORIOS',
      shirts: t.code === 'EN' ? 'TEES' : 'POLOS',
      'Air Jordan': t.filters.airJordan,
      'Air Force 1': t.filters.airForce1,
      'Air Max': t.filters.airMax,
      'Basketball': t.filters.basketball
    };

    document.querySelectorAll('button[data-filter]').forEach(b => {
      const f = b.dataset.filter;
      if (filterBtnLabels[f]) b.textContent = filterBtnLabels[f];
    });

    // Actualizar textos del widget de marcas
    const brandsTitle = document.querySelector('[data-i18n-brands-title]');
    if (brandsTitle) brandsTitle.textContent = t.code === 'EN' ? 'BRANDS' : 'MARCAS';
    const brandsAll = document.querySelector('[data-i18n-brands-all]');
    if (brandsAll) brandsAll.textContent = t.code === 'EN' ? 'ALL' : 'TODOS';

    updateSelectionLabel(t);
    applyAllFilters();
  };

  // Sincronización entre botones de secciones y tarjetas de marcas
  const syncFilterSelection = (filterVal, shouldRender = true) => {
    currentActiveFilter = filterVal;
    document.querySelectorAll('[data-filter]').forEach(el => el.classList.remove('active'));
    document.querySelectorAll(`[data-filter="${filterVal}"]`).forEach(el => el.classList.add('active'));

    const t = (window.RITMO_I18N && window.RITMO_I18N.getT()) || null;
    updateSelectionLabel(t);
    if (shouldRender) render(filterProducts(currentActiveFilter));
  };

  document.querySelectorAll('[data-filter]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      syncFilterSelection(btn.dataset.filter, false);
      updateClearIndicators();
      applyAllFilters();
    });
  });

  // ── Función reutilizable para colapsar un widget ──
  // Por defecto TODAS las franjas (MARCAS, GRUPOS, CATEGORÍAS y SECCIONES)
  // arrancan cerradas en cualquier tamaño de pantalla; el usuario las abre con un clic.
  const initCollapseWidget = (widget) => {
    if (!widget) return;
    const header = widget.querySelector('.brand-filter-header');
    const expandBtn = widget.querySelector('.brand-expand-btn');

    widget.classList.add('is-collapsed');
    const toggleText = widget.querySelector('[data-i18n-brands-toggle]');
    if (toggleText) toggleText.textContent = 'VER MÁS';
    const chevronEl = widget.querySelector('.brand-header-chevron');
    if (chevronEl) chevronEl.textContent = '▼';
    if (expandBtn) {
      const chevronBtn = expandBtn.querySelector('span:last-child');
      if (chevronBtn) chevronBtn.textContent = '▼';
      const labelSpan = expandBtn.querySelector('span:first-child');
      if (labelSpan && !labelSpan.hasAttribute('data-i18n-brands-toggle')) {
        labelSpan.textContent = 'VER MÁS';
      }
    }

    const toggleCollapse = () => {
      const isCollapsed = widget.classList.toggle('is-collapsed');
      const toggleText = widget.querySelector('[data-i18n-brands-toggle]');
      const chevronEl = widget.querySelector('.brand-header-chevron');
      if (chevronEl) chevronEl.textContent = isCollapsed ? '▼' : '▲';
      if (toggleText) {
        toggleText.textContent = isCollapsed ? 'VER MÁS' : 'VER MENOS';
      }
      if (expandBtn) {
        const chevronBtn = expandBtn.querySelector('span:last-child');
        if (chevronBtn) chevronBtn.textContent = isCollapsed ? '▼' : '▲';
        const labelSpan = expandBtn.querySelector('span:first-child');
        if (labelSpan && !labelSpan.hasAttribute('data-i18n-brands-toggle')) {
          labelSpan.textContent = isCollapsed ? 'VER MÁS' : 'VER MENOS';
        }
      }
    };

    if (header) header.addEventListener('click', toggleCollapse);
    if (expandBtn) expandBtn.addEventListener('click', toggleCollapse);
  };

  // Inicializar todos los widgets de filtro con colapso + radar
  document.querySelectorAll('.brand-filter-widget').forEach(w => initCollapseWidget(w));

  // ── Filtros de GRUPO (A–G) ──
  let activeGroupFilter = 'all';
  let activeCatFilter = 'all';
  let activeSort = 'featured';

  const sortItems = (items, sortMode) => {
    const sorted = [...items];
    if (sortMode === 'price-asc') {
      return sorted.sort((a, b) => {
        if (a.price === null) return 1;
        if (b.price === null) return -1;
        return a.price - b.price;
      });
    }
    if (sortMode === 'price-desc') {
      return sorted.sort((a, b) => {
        if (a.price === null) return 1;
        if (b.price === null) return -1;
        return b.price - a.price;
      });
    }
    if (sortMode === 'discount') {
      return sorted.sort((a, b) => {
        const discA = a.price ? 0.26 : -1;
        const discB = b.price ? 0.26 : -1;
        return discB - discA;
      });
    }
    return sorted; // 'featured': orden por inventario original
  };

  const applyAllFilters = () => {
    let result = filterProducts(currentActiveFilter);
    if (activeGroupFilter !== 'all') {
      result = result.filter(p => p.group === activeGroupFilter);
    }
    if (activeCatFilter !== 'all') {
      if (activeCatFilter === 'Nike Basketball') {
        result = result.filter(p => p.category.startsWith('Nike Basketball'));
      } else {
        result = result.filter(p => p.category === activeCatFilter);
      }
    }
    render(sortItems(result, activeSort));
  };

  const sortSelect = document.getElementById('catalog-sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      activeSort = e.target.value;
      applyAllFilters();
    });
  }

  const groupWidget = document.getElementById('group-filter-widget');
  if (groupWidget) {
    groupWidget.querySelectorAll('[data-filter-group]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const val = btn.dataset.filterGroup;
        activeGroupFilter = val;
        groupWidget.querySelectorAll('[data-filter-group]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        updateClearIndicators();
        applyAllFilters();
      });
    });
  }

  // ── Filtros de CATEGORÍA ──
  const catWidget = document.getElementById('cat-filter-widget');
  if (catWidget) {
    catWidget.querySelectorAll('[data-filter-cat]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const val = btn.dataset.filterCat;
        activeCatFilter = val;
        catWidget.querySelectorAll('[data-filter-cat]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        updateClearIndicators();
        applyAllFilters();
      });
    });
  }

  // ── Widget SECCIONES: colapso + radar + activación de .sec-item ──
  const secWidget = document.getElementById('sec-filter-widget');
  if (secWidget) {
    secWidget.querySelectorAll('.sec-item').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const filterVal = btn.dataset.filter;
        secWidget.querySelectorAll('.sec-item').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        syncFilterSelection(filterVal, false);
        updateClearIndicators();
        applyAllFilters();
      });
    });
  }

  // ── Indicadores visuales de filtros activos en los enlaces LIMPIAR ──
  const updateClearIndicators = () => {
    const isBrandActive = currentActiveFilter.startsWith('brand-');
    const isGroupActive = activeGroupFilter !== 'all';
    const isCatActive = activeCatFilter !== 'all';
    const isSecActive = !isBrandActive && currentActiveFilter !== 'all';

    const btnBrand = document.querySelector('.brand-clear-link[data-clear="brand"]');
    const btnGroup = document.querySelector('.brand-clear-link[data-clear="group"]');
    const btnCat = document.querySelector('.brand-clear-link[data-clear="cat"]');
    const btnSec = document.querySelector('.brand-clear-link[data-clear="sec"]');

    if (btnBrand) btnBrand.classList.toggle('has-filter', isBrandActive);
    if (btnGroup) btnGroup.classList.toggle('has-filter', isGroupActive);
    if (btnCat) btnCat.classList.toggle('has-filter', isCatActive);
    if (btnSec) btnSec.classList.toggle('has-filter', isSecActive);
  };

  // ── Botones / enlaces LIMPIAR para cada franja individual ──
  document.querySelectorAll('.brand-clear-link').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation(); // Evita que colapse/abra la franja al hacer clic en limpiar
      const type = btn.dataset.clear;

      if (type === 'brand') {
        if (currentActiveFilter.startsWith('brand-')) {
          syncFilterSelection('all', false);
        }
        const brandWidgetEl = document.getElementById('brand-filter-widget');
        if (brandWidgetEl) {
          brandWidgetEl.querySelectorAll('.brand-card-item').forEach(c => c.classList.remove('active'));
          const allBtn = brandWidgetEl.querySelector('.brand-pill-all');
          if (allBtn) allBtn.classList.add('active');
        }
      } else if (type === 'group') {
        activeGroupFilter = 'all';
        if (groupWidget) {
          groupWidget.querySelectorAll('[data-filter-group]').forEach(b => b.classList.remove('active'));
          const allBtn = groupWidget.querySelector('[data-filter-group="all"]');
          if (allBtn) allBtn.classList.add('active');
        }
      } else if (type === 'cat') {
        activeCatFilter = 'all';
        if (catWidget) {
          catWidget.querySelectorAll('[data-filter-cat]').forEach(b => b.classList.remove('active'));
          const allBtn = catWidget.querySelector('[data-filter-cat="all"]');
          if (allBtn) allBtn.classList.add('active');
        }
      } else if (type === 'sec') {
        if (!currentActiveFilter.startsWith('brand-')) {
          syncFilterSelection('all', false);
        }
        if (secWidget) {
          secWidget.querySelectorAll('.sec-item').forEach(b => b.classList.remove('active'));
          const allBtn = secWidget.querySelector('.sec-item[data-filter="all"]');
          if (allBtn) allBtn.classList.add('active');
        }
      }

      updateClearIndicators();
      applyAllFilters();
    });
  });

  window.addEventListener('languagechange', () => {
    updateFiltersAndText();
  });
}
