import { PageData } from './types';

export const GLOBAL_STYLE_PROMPT = `
Style: Animated, colorful, kid-friendly illustration, children's e-book style.
Soft pastel colors, smooth outlines, big expressive eyes, friendly faces.
Simple backgrounds suitable for kindergarten to grade 2.
Characters:
- Lila: 7-year-old girl, wavy brown hair, yellow T-shirt, blue shorts.
- Toto: Small white dog with brown spots.
- Nino: Cute baby elephant, tiny tusks, round eyes, blue scarf.
`;

export const STORY_PAGES: PageData[] = [
  {
    id: 1,
    title: "Lila in the Jungle Path",
    sceneDescription: "Lila walks along a bright jungle path holding a small backpack. Birds fly above. Lush green plants and flowers.",
    dialogue: [
      { speaker: "Lila", text: "What a beautiful day!" },
      { speaker: "Toto", text: "Woof! Adventure time!" }
    ]
  },
  {
    id: 2,
    title: "The Crying Sound",
    sceneDescription: "Lila and Toto stop on the path looking curious. Nearby bushes are shaking. A visible sound effect 'Waaaah!' is near the bushes.",
    dialogue: [
      { speaker: "Lila", text: "Did you hear that?" },
      { speaker: "Toto", text: "Woof?" }
    ]
  },
  {
    id: 3,
    title: "Baby Elephant Appears",
    sceneDescription: "A small cute baby elephant (Nino) with a blue scarf pops out of the bushes, looking sad and crying.",
    dialogue: [
      { speaker: "Nino", text: "I’m lost!" },
      { speaker: "Lila", text: "Don’t worry. We’ll help you!" }
    ]
  },
  {
    id: 4,
    title: "Lila Comforts Nino",
    sceneDescription: "Close up shot. Lila gently pats Nino’s head. Toto sits beside them wagging his tail. Friendly atmosphere.",
    dialogue: [
      { speaker: "Lila", text: "What’s your name?" },
      { speaker: "Nino", text: "Nino…" }
    ]
  },
  {
    id: 5,
    title: "The Search Begins",
    sceneDescription: "Lila, Toto, and Nino walking deeper into the jungle together. Tall trees, vines, and colorful butterflies around them.",
    dialogue: [
      { speaker: "Lila", text: "Let’s find your family." },
      { speaker: "Toto", text: "Let’s go!" }
    ]
  },
  {
    id: 6,
    title: "Crossing the River",
    sceneDescription: "A small wooden bridge over a calm blue river. Nino looks scared at the water. Lila reaches out her hand.",
    dialogue: [
      { speaker: "Nino", text: "I’m scared…" },
      { speaker: "Lila", text: "Hold my hand. You’re safe." }
    ]
  },
  {
    id: 7,
    title: "Friendly Monkeys",
    sceneDescription: "Cute animated monkeys hanging and swinging on vines above. They look curious and friendly.",
    dialogue: [
      { speaker: "Monkeys", text: "Hello! Who are you looking for?" },
      { speaker: "Lila", text: "A baby elephant’s parents." }
    ]
  },
  {
    id: 8,
    title: "Monkeys Give Directions",
    sceneDescription: "The monkeys point their fingers toward a bright, sunny open area in the distance.",
    dialogue: [
      { speaker: "Monkey leader", text: "Try the big clearing!" },
      { speaker: "Toto", text: "Thank you!" }
    ]
  },
  {
    id: 9,
    title: "Footprints Found",
    sceneDescription: "The group looks down at the ground. There are large, round elephant footprints in the mud.",
    dialogue: [
      { speaker: "Lila", text: "Look! Elephant prints!" },
      { speaker: "Nino", text: "Maybe my family!" }
    ]
  },
  {
    id: 10,
    title: "Walking in the Clearing",
    sceneDescription: "A bright open grassy field with colorful wildflowers (red, yellow, purple). The sun is shining.",
    dialogue: [
      { speaker: "Lila", text: "We’re getting closer." },
      { speaker: "Toto", text: "Sniff sniff… elephant smell!" }
    ]
  },
  {
    id: 11,
    title: "Big Elephants Appear",
    sceneDescription: "Two large adult elephants appear in the clearing with happy, relieved expressions.",
    dialogue: [
      { speaker: "Mother Elephant", text: "Nino!" },
      { speaker: "Nino", text: "Mom! Dad!" }
    ]
  },
  {
    id: 12,
    title: "Family Reunited",
    sceneDescription: "Heartwarming scene. Nino is hugging his parents with his trunk. Lila and Toto watch happily.",
    dialogue: [
      { speaker: "Nino", text: "Thank you, Lila!" },
      { speaker: "Lila", text: "You’re welcome!" }
    ]
  },
  {
    id: 13,
    title: "Elephants Give a Gift",
    sceneDescription: "The Mother Elephant places a beautiful flower crown on Lila's head using her trunk.",
    dialogue: [
      { speaker: "Mother Elephant", text: "A gift for your kindness." },
      { speaker: "Lila", text: "It’s beautiful!" }
    ]
  },
  {
    id: 14,
    title: "Goodbye Scene",
    sceneDescription: "Nino and his parents wave goodbye (raise trunks). Lila and Toto walk away down a path.",
    dialogue: [
      { speaker: "Nino", text: "Visit us soon!" },
      { speaker: "Toto", text: "Woof woof!" }
    ]
  },
  {
    id: 15,
    title: "The End",
    sceneDescription: "Lila and Toto walking back home on a path during a beautiful sunset. Peaceful, warm colors.",
    dialogue: [],
    textOnly: "The End — Always be kind, and you will find new friends everywhere."
  }
];