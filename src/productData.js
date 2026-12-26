export const productReference = {
  url: 'https://www.apple.com/in/iphone-18-pro/specs/',
  checkedOn: '2026-12-26',
  checkedLabel: '26 December 2026',
}

export const colours = [
  { name: 'Burgundy', hex: '#5b1832', finish: 'Deep burgundy' },
  { name: 'Glacier', hex: '#d9e3e7', finish: 'Pearlescent glacier' },
  { name: 'Silver', hex: '#c8c8c6', finish: 'Natural silver' },
  { name: 'Black', hex: '#252629', finish: 'Space black' },
]

export const models = {
  pro: {
    name: 'iPhone 18 Pro',
    shortName: 'Pro',
    display: '6.3-inch',
    resolution: '2622-by-1206',
    weight: '211 grams',
    capacity: ['256GB', '512GB', '1TB', '2TB'],
    typicalBattery: '24 hours',
    videoPlayback: '36 hours',
    streamedPlayback: '33 hours',
  },
  max: {
    name: 'iPhone 18 Pro Max',
    shortName: 'Pro Max',
    display: '6.9-inch',
    resolution: '2868-by-1320',
    weight: '249 grams',
    capacity: ['256GB', '512GB', '1TB', '2TB'],
    typicalBattery: '30 hours',
    videoPlayback: '45 hours',
    streamedPlayback: '40 hours',
  },
}

export const featureSections = [
  {
    id: 'design',
    eyebrow: 'Design',
    title: 'Stronger by nature.',
    copy: 'An aluminum unibody, Ceramic Shield 2 front and Ceramic Shield back create a seamless, remarkably durable form.',
  },
  {
    id: 'display',
    eyebrow: 'Display',
    title: 'Every detail, vividly alive.',
    copy: 'Super Retina XDR, ProMotion up to 120Hz and 3000-nit peak outdoor brightness make content feel exceptionally clear.',
  },
  {
    id: 'camera',
    eyebrow: 'Camera',
    title: 'The light is yours.',
    copy: 'A 48MP Pro Fusion system with a variable-aperture Fusion Main camera brings greater low-light, depth and control.',
  },
  {
    id: 'chip',
    eyebrow: 'A20 Pro',
    title: 'AI, accelerated.',
    copy: 'A 6-core CPU, 7-core GPU with Neural Accelerators and a dual 16-core Neural Engine deliver breakthrough on-device intelligence.',
  },
  {
    id: 'intelligence',
    eyebrow: 'Apple Intelligence',
    title: 'Siri, more personal.',
    copy: 'Siri AI is integrated across your apps, designed to understand more context while protecting privacy with on-device processing.',
  },
  {
    id: 'battery',
    eyebrow: 'Battery',
    title: 'Power for more.',
    copy: 'Fast charging reaches up to 50% in around 15 minutes with a compatible 60W or higher Adjustable Voltage Supply adapter.',
  },
]

export const engineeringCallouts = [
  {
    id: 'display',
    eyebrow: '01 / Display',
    title: 'Built for brilliance.',
    detail: 'Super Retina XDR with ProMotion up to 120Hz.',
  },
  {
    id: 'camera',
    eyebrow: '02 / Camera',
    title: 'Pro Fusion system.',
    detail: '48MP Pro Fusion camera system.',
  },
  {
    id: 'processor',
    eyebrow: '03 / Processor',
    title: 'A20 Pro.',
    detail: '6-core CPU, 7-core GPU and dual 16-core Neural Engine.',
  },
  {
    id: 'battery',
    eyebrow: '04 / Battery',
    title: 'Power that lasts.',
    detail: '',
  },
]

export const technicalSpecs = [
  {
    title: 'Finish and construction',
    rows: [
      ['Finish', 'Burgundy, Glacier, Silver, Black'],
      ['Front', 'Ceramic Shield 2'],
      ['Back', 'Ceramic Shield'],
      ['Frame', 'Aluminum unibody'],
      ['Resistance', 'IP68, maximum depth of 6 meters up to 30 minutes'],
    ],
  },
  {
    title: 'Display',
    rows: [
      ['Type', 'Super Retina XDR all-screen OLED'],
      ['Refresh rate', 'ProMotion adaptive refresh rates up to 120Hz'],
      ['Brightness', '1000 nits typical, 1600 nits HDR, 3000 nits outdoor peak'],
      ['Contrast', '2,000,000:1 typical'],
      ['Features', 'Dynamic Island, Always-On display, HDR, True Tone, P3 wide color'],
    ],
  },
  {
    title: 'Camera',
    rows: [
      ['Pro system', '48MP Pro Fusion'],
      ['Main', '48MP with variable aperture ƒ/1.48–ƒ/4.0'],
      ['Ultra Wide', '48MP, 13 mm, ƒ/2.2'],
      ['Telephoto', '48MP, 100 mm (4x), ƒ/2.8'],
      ['Front', '18MP Center Stage, ƒ/1.9'],
    ],
  },
  {
    title: 'Chip',
    rows: [
      ['Chip', 'A20 Pro'],
      ['CPU', '6-core with 2 super cores and 4 efficiency cores'],
      ['GPU', '7-core with Neural Accelerators'],
      ['Neural Engine', 'Dual 16-core'],
      ['Other', 'Hardware-accelerated ray tracing'],
    ],
  },
  {
    title: 'Connectivity',
    rows: [
      ['Cellular', '5G sub-6 GHz and mmWave, Gigabit LTE'],
      ['Wi-Fi', 'Apple N1, Wi-Fi 7 (802.11be)'],
      ['Bluetooth', 'Bluetooth 6'],
      ['Other wireless', 'Thread, second-generation Ultra Wideband, NFC'],
      ['Connector', 'USB-C'],
    ],
  },
]
