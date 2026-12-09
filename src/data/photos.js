// Photo sets, newest first. Each photo comes in three sizes: the gallery file (src),
// a 4800 px one (large) and the full-resolution original (full). The full-screen view
// shows them in that order as each downloads. width and height are the original's.
// The Photography page and its nav link only appear once there's a photo.
// in(dir) makes photo entries for public/photos/<dir>/; pass { wide: true } for a
// panorama, which gets a row of its own.
const inDir = (dir) => (name, width, height, alt, extra = {}) => ({
  src: `photos/${dir}/${name}.jpg`,
  large: `photos/${dir}/${name}-large.jpg`,
  full: `photos/${dir}/${name}-full.jpg`,
  width,
  height,
  alt,
  ...extra,
});
const twinPeaks = inDir('twin-peaks');
const ucsb = inDir('ucsb');
const yosemite = inDir('yosemite');
const landsEnd = inDir('lands-end');
const seattle = inDir('seattle');
const zhangjiajie = inDir('zhangjiajie');
const zhangjiajieCanyon = inDir('zhangjiajie-canyon');
const chongqing = inDir('chongqing');
const hangzhou = inDir('hangzhou');
const shanghai = inDir('shanghai');
const greatWall = inDir('great-wall');
const beijing = inDir('beijing');
const forbiddenCity = inDir('forbidden-city');
const zoo = inDir('zoo');

export const albums = [
  {
    place: 'Twin Peaks',
    date: 'December 2026',
    photos: [
      twinPeaks('pano', 31658, 4060, 'Panorama of San Francisco from Twin Peaks before sunset, from the Golden Gate Bridge to the Bay, with Market Street leading downtown', { wide: true }),
    ],
  },
  {
    place: 'UCSB',
    date: 'November 2026',
    photos: [
      ucsb('dsc04953', 7008, 4672, 'A rocky headland running toward coastal mountains above the Pacific'),
      ucsb('dsc04950', 7008, 4672, 'A rock in the sea below a sunlit horizon, with coastal scrub in front'),
    ],
  },
  {
    place: 'Yosemite',
    date: 'October 2026',
    photos: [
      yosemite('night-sky', 7008, 4672, 'Stars and the Andromeda galaxy over a silhouetted tree'),
      yosemite('dsc04517', 4672, 7008, 'El Capitan rising behind pine trees'),
      yosemite('dsc04187', 7008, 4672, 'Half Dome framed by tall pines'),
      yosemite('dsc04430', 7008, 4672, 'Granite peaks above a rocky trail'),
      yosemite('dsc04898', 7008, 4672, 'Half Dome above a granite slope dotted with pines'),
      yosemite('dsc04435', 7008, 4672, 'Granite canyon walls and pines in afternoon light'),
    ],
  },
  {
    place: 'Lands End + Fleet Week',
    date: 'October 2026',
    photos: [
      landsEnd('dsc03705', 7008, 4672, 'Blue Angels jets trailing smoke across a blue sky'),
      landsEnd('dsc03880', 7008, 4672, 'Cypress silhouette over the Pacific at Lands End'),
      landsEnd('dsc03909', 7008, 4672, 'Golden Gate Bridge beyond the cliffs at Lands End'),
      landsEnd('pano', 12105, 3745, 'Panorama of the Pacific and the Marin Headlands from Lands End, framed by a cypress', { wide: true }),
      landsEnd('dsc03946', 4672, 7008, 'Waves breaking around rocks below Lands End'),
      landsEnd('dsc03948', 4672, 7008, 'Golden Gate Bridge through cypress trees'),
      landsEnd('dsc03963', 7008, 4672, 'Birds flying past the Golden Gate Bridge'),
    ],
  },
  {
    place: 'Seattle',
    date: 'Summer 2026',
    photos: [
      // The Space Needle centered between Discovery Park and Lake Union, then the lighthouse
      // and Snow Lake larger below
      seattle('dsc03426', 7008, 4672, 'Puget Sound framed between two trees at Discovery Park'),
      seattle('dsc03391', 4672, 7008, 'The Space Needle above the marinas of Lake Union'),
      seattle('dsc03394', 7008, 4672, 'The Seattle skyline across Lake Union, with a speedboat and a sailboat'),
      seattle('dsc03452', 7008, 4672, 'The West Point lighthouse at Discovery Park under big summer clouds'),
      seattle('dsc03563', 7008, 4672, 'Stone cairns on the shore of Snow Lake below misty, forested peaks'),
    ],
  },
  {
    place: 'Zhangjiajie',
    date: 'May 2026',
    photos: [
      // 3279 centered large between the two pillar verticals, then the panorama, then 3307
      // centered between 3244 and 3171. 3307's full file is the HDR original (its gain map
      // kept), so it brightens on HDR screens once it loads; the other two sizes are standard.
      zhangjiajie('dsc03082', 4672, 7008, 'A lone sandstone pillar topped with trees rising out of a green gorge'),
      zhangjiajie('dsc03279', 7008, 4672, 'Backlit sandstone pillars in layers of haze, with light rays and a pine branch in the corner'),
      zhangjiajie('dsc03122', 4672, 7008, 'Sandstone pillars between a tree-covered cliff and a sheer rock face'),
      zhangjiajie('pano', 16862, 5811, 'Panorama of sandstone pillars and forested ridges under a cloudy sky', { wide: true }),
      zhangjiajie('dsc03244', 7008, 4672, 'Hazy rows of sandstone pillars beyond the corner of a tiled temple roof'),
      zhangjiajie('dsc03307', 4605, 6907, 'Sandstone pillars in evening haze below a pine branch, with the sun at the edge of the sky'),
      zhangjiajie('dsc03171', 7008, 4672, 'Sunlit green ridges rolling toward distant mountains'),
      zhangjiajie('dsc03133', 7008, 4672, 'Small turtles sunning themselves on the back of a stone turtle in a pond'),
      zhangjiajie('dsc03187', 7008, 4672, 'A fluffy white dog standing in the sun outside a row of vending machines'),
    ],
  },
  {
    place: 'Zhangjiajie Grand Canyon',
    date: 'May 2026',
    photos: [
      // The canyon panorama full width (cropped to drop the bridge cables), then a symmetric
      // row: the glass bridge and the side view of it, with the waterfall between
      zhangjiajieCanyon('pano', 9409, 5454, 'The Zhangjiajie Grand Canyon from the glass bridge, a green river winding between sheer cliffs, with a sightseeing elevator on the right', { wide: true }),
      zhangjiajieCanyon('dsc02842', 7008, 4672, 'Looking down the length of the glass bridge, its cables converging over the canyon'),
      zhangjiajieCanyon('dsc02987', 4672, 7008, 'A waterfall pouring under a canyon walkway, with the glass bridge far above'),
      zhangjiajieCanyon('dsc02935', 7008, 4672, 'The glass bridge spanning the canyon between forested cliffs'),
    ],
  },
  {
    place: 'Chongqing',
    date: 'May 2026',
    photos: [
      chongqing('dsc02738', 4672, 7008, 'Chongqing at night between skyscrapers, with a red bridge over the river'),
      chongqing('dsc02761', 7008, 4672, 'A lit-up tour boat on the river at night'),
      chongqing('dsc02764', 7008, 4672, 'Riverside towers lit up at night'),
      chongqing('pano', 16882, 5750, "Night panorama of Chongqing's skyline along the river", { wide: true }),
    ],
  },
  {
    place: 'Hangzhou',
    date: 'May 2026',
    photos: [
      hangzhou('dsc02418', 7008, 4672, 'A pavilion bridge on West Lake between stands of trees, with hills behind'),
      hangzhou('dsc02626', 4672, 7008, 'A lone bench on a lakeside path under a tree, with misty hills across West Lake'),
      hangzhou('dsc02606', 7008, 4672, 'A rope line running across West Lake toward willow-lined causeways and hills'),
      hangzhou('dsc02443', 7008, 4672, 'A small boat in the middle of West Lake, the water split between blue and gold light'),
      hangzhou('dsc02701', 7008, 4672, "Hangzhou's skyline lit up at night, reflected in the Qiantang River"),
    ],
  },
  {
    place: 'Shanghai',
    date: 'May 2026',
    photos: [
      // Four verticals in one row, skylines at the ends, then the panorama
      shanghai('dsc02321', 4672, 7008, 'The Oriental Pearl Tower and Lujiazui towers across the Huangpu River'),
      shanghai('dsc02273', 4672, 7008, 'A street of brick and glass buildings leading to the Oriental Pearl Tower in the haze'),
      shanghai('dsc02208', 4672, 7008, 'The Nanpu Bridge tower rising between trees above a garden sign and beds of red begonias'),
      shanghai('dsc02290', 4672, 7008, 'Shanghai Tower and the Shanghai World Financial Center above the Pudong skyline'),
      shanghai('river-pano', 19907, 5811, 'Panorama of the Huangpu River and the Pudong skyline, framed by curving riverside railings', { wide: true }),
    ],
  },
  {
    place: 'Great Wall',
    date: 'May 2026',
    photos: [
      // Two symmetric rows: the empty pathway centered on top; below, 1053 large between the verticals
      greatWall('dsc00956', 7008, 4672, 'Watchtowers on a distant ridge above layers of hazy blue mountains'),
      greatWall('wall-no-ppl', 7008, 4672, 'An empty stretch of the Great Wall leading toward the mountains'),
      greatWall('dsc01077', 7008, 4672, 'The Great Wall running along a ridge under a wide sky, with visitors on the wall'),
      greatWall('stretching-wall-no-ppl', 4672, 7008, 'The Great Wall winding across forested ridges beyond the battlements'),
      greatWall('dsc01053', 7008, 4672, 'The Great Wall winding over a green ridge, with visitors on the steps below'),
      greatWall('dsc00808', 4672, 7008, 'Green mountains framed by an arched window in a Great Wall watchtower'),
    ],
  },
  {
    place: 'Beijing',
    date: 'May 2026',
    photos: [
      // The rainy courtyard first, then the Summer Palace
      beijing('dsc00744', 7008, 4672, 'Crowds with umbrellas crossing a rain-soaked temple courtyard in Beijing'),
      beijing('dsc01633', 4672, 7008, 'A green glazed dragon on a yellow-tiled roof under spring leaves at the Summer Palace'),
      beijing('dsc01636', 7008, 4672, 'Red-walled temple halls climbing a hillside at the Summer Palace, with two people walking below'),
      beijing('dsc01640', 7008, 4672, 'A row of guardian figures along a green-tiled roof ridge'),
      beijing('dsc01821', 4672, 7008, 'Kunming Lake seen down through the trees from Longevity Hill'),
      beijing('dsc01979', 7008, 4672, 'Speedboats and dragon boats docked on green water under willows'),
      beijing('dsc02007', 7008, 4672, 'A pagoda on a hill in front of layered blue mountains, with boats on the lake'),
      beijing('dsc02052', 7008, 4672, 'The Seventeen-Arch Bridge across Kunming Lake'),
      beijing('dsc02123', 4672, 7008, 'Crowds crossing the Seventeen-Arch Bridge, with a pagoda in the distance'),
      beijing('dsc02162', 4672, 7008, 'A pavilion and dock on the lake below a hilltop pagoda and mountains'),
    ],
  },
  {
    place: 'Forbidden City',
    date: 'May 2026',
    photos: [
      // Symmetric rows: the corner tower centered, then three verticals between the hall and
      // the throne room, then the details
      forbiddenCity('dsc01361', 7008, 4672, 'Guardian figures along the upturned corner of a yellow-tiled roof against the sky'),
      forbiddenCity('dsc01531', 4672, 7008, 'A corner tower of the Forbidden City rising above green trees'),
      forbiddenCity('dsc01330', 7008, 4672, 'A glazed tile medallion of green vines and orange flowers on a red wall'),
      forbiddenCity('dsc01236', 7008, 4672, 'A yellow-roofed hall above layered white marble terraces'),
      forbiddenCity('dsc01395', 4672, 7008, 'A red studded door set into a rock grotto'),
      forbiddenCity('dsc01212', 4672, 7008, 'A marble walkway leading across a crowded courtyard to a great hall'),
      forbiddenCity('dsc01357', 4672, 7008, 'A bronze crane statue in front of a yellow-tiled roof'),
      forbiddenCity('dsc01250', 7008, 4672, 'A throne room seen between red pillars, with calligraphy panels on either side'),
      forbiddenCity('dsc01368', 7008, 4672, 'Ornate bronze fittings on a red lattice door'),
      forbiddenCity('dsc01350', 7008, 4672, 'A palace-shaped ice cream held up in front of a hall and a crowd'),
      forbiddenCity('dsc01476', 7008, 4672, 'Orange, white and yellow koi swimming in green water'),
    ],
  },
  {
    place: 'Zoo',
    date: 'April 2026',
    photos: [
      // The meerkat centered on top, Silver centered below
      zoo('frog', 7008, 4672, 'A tiny blue poison dart frog in a haze of soft focus beside a hollow log'),
      zoo('standing-look-at-me', 4672, 7008, 'A meerkat standing upright on a log, staring straight at the camera'),
      zoo('croc', 7008, 4672, "A crocodile's eye and scaly back just above the water"),
      zoo('bird-on-water', 7008, 4672, 'A black-necked stilt wading in shallow water beside its reflection'),
      zoo('silver', 7008, 4672, 'A long-haired grey cat sitting on a wooden floor, looking at the camera'),
      zoo('tiny-things-huddled', 7008, 4672, 'Cotton-top tamarins huddled together in a wooden box'),
    ],
  },
];

export const photos = albums.flatMap((album) => album.photos);
