export interface KidsLessonsLocale {
  abc: Record<string, { word: string; soundCue: string; sentence: string }>;
  phonicsGroups: Record<string, string>;
  phonicsWords: Record<string, string>;
  numbers: Record<number, { word: string; objectLabel: string }>;
  colorsShapes: Record<string, { name: string; sentence: string }>;
  animals: Record<string, { name: string; fact: string }>;
  food: Record<string, { name: string; taste: string; sentence: string }>;
  opposites: Record<string, { leftWord: string; rightWord: string; leftHint: string; rightHint: string }>;
  bodyClothes: Record<string, { name: string; tag: string; sentence: string }>;
  weatherNature: Record<string, { name: string; tag: string; sentence: string }>;
  vehicles: Record<string, { name: string; tag: string; sentence: string }>;
  sightWords: Record<string, { word: string; category: string; sentence: string }>;
  weatherScenarios: Array<{ prompt: string; choices: Record<string, string> }>;
  stories: Record<
    string,
    { title: string; lines: [string, string, string, string]; question: string; options: [string, string, string] }
  >;
  emotions: Record<string, { name: string; tag: string; sentence: string }>;
  daysSeasons: Record<string, { name: string; tag: string; sentence: string }>;
  helpers: Record<string, { name: string; tag: string; sentence: string }>;
  scrambleWords: Record<string, string>;
}
