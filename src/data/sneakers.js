const classic = [1, 1, 1]
const runner = [1.1, 0.9, 0.95]
const urban = [1, 1.1, 1.05]

export const sneakers = [
  {
    id: 'classic',
    name: 'Sole Classic',
    desc: 'Minimal everyday sneaker',
    tag: 'EVERYDAY',
    bg: '#f2efe9',
    modelPath: '/models/test/scene.gltf',
    stretch: classic,
    defaultPreset: 'pure-white',
  },
  {
    id: 'runner',
    name: 'Sole Runner',
    desc: 'Sport-inspired sneaker',
    tag: 'SPORT',
    bg: '#e6edf3',
    modelPath: '/models/test/scene.gltf',
    stretch: runner,
    defaultPreset: 'ocean-blue',
  },
  {
    id: 'urban',
    name: 'Sole Urban',
    desc: 'Modern streetwear sneaker',
    tag: 'STREETWEAR',
    bg: '#e9e9e9',
    modelPath: '/models/test/scene.gltf',
    stretch: urban,
    defaultPreset: 'midnight-black',
  },
]

export const getSneaker = (id) => sneakers.find((s) => s.id === id)