import type { WordIconRef } from '../components/IllustratedWord';
import type { VocabTopicId } from '../components/VocabTopicDiagramSvg';
import { VOCABS_PACK_A, type RawVocabTuple } from './vocabsPackA';
import { VOCABS_PACK_B } from './vocabsPackB';
import { VOCABS_PACK_C } from './vocabsPackC';

export interface VocabTopicMeta {
  id: VocabTopicId;
  title: string;
  color: string;
  soft: string;
  icon: WordIconRef;
  diagramWords: string[];
}

export interface VocabWord1500 {
  id: string;
  topicId: VocabTopicId;
  topicTitle: string;
  word: string;
  hint: string;
  icon: WordIconRef;
  uk?: string;
}

export const VOCAB_TOPICS: VocabTopicMeta[] = [
  { id: 'basics', title: 'Hello & Time', color: '#0F766E', soft: '#E7F4F2', icon: 'obj:watch', diagramWords: ['Hello', 'Today', 'Morning', 'Night', 'Clock', 'Week'] },
  { id: 'family', title: 'People & Family', color: '#6D28D9', soft: '#F2EDFD', icon: 'atlas:heart_organ', diagramWords: ['Mother', 'Father', 'Friend', 'Happy', 'Smile', 'Kind'] },
  { id: 'body', title: 'Body & Face', color: '#BE123C', soft: '#FCEDF0', icon: 'atlas:hand', diagramWords: ['Head', 'Eye', 'Ear', 'Hand', 'Leg', 'Foot'] },
  { id: 'health', title: 'Health & Doctor', color: '#0F766E', soft: '#E7F4F2', icon: 'vb:stethoscope', diagramWords: ['Doctor', 'Hospital', 'Pill', 'Rest', 'Water', 'Safe'] },
  { id: 'house', title: 'House & Rooms', color: '#4D7C0F', soft: '#EFF6E3', icon: 'home:house', diagramWords: ['Bedroom', 'Kitchen', 'Bathroom', 'Living room', 'Sofa', 'Bed'] },
  { id: 'food', title: 'Meals & Kitchen', color: '#C2410C', soft: '#FCF0E9', icon: 'home:plate', diagramWords: ['Fork', 'Knife', 'Cup', 'Bread', 'Egg', 'Soup'] },
  { id: 'fruit', title: 'Fruit & Drinks', color: '#047857', soft: '#E7F5EF', icon: 'food:apple', diagramWords: ['Apple', 'Banana', 'Orange', 'Carrot', 'Tomato', 'Tea'] },
  { id: 'clothes', title: 'Clothes', color: '#6D28D9', soft: '#F2EDFD', icon: 'cloth:shirt', diagramWords: ['Shirt', 'Pants', 'Jacket', 'Shoes', 'Hat', 'Coat'] },
  { id: 'shopping', title: 'Shopping & Money', color: '#D97706', soft: '#FEF3C7', icon: 'town:shop', diagramWords: ['Shop', 'Price', 'Cash', 'Card', 'Bag', 'Receipt'] },
  { id: 'town', title: 'Town & Places', color: '#0F766E', soft: '#E7F4F2', icon: 'town:hospital', diagramWords: ['School', 'Hospital', 'Station', 'Park', 'Bank', 'Map'] },
  { id: 'travel', title: 'Travel', color: '#0369A1', soft: '#E8F3FA', icon: 'town:airport', diagramWords: ['Airport', 'Airplane', 'Train', 'Passport', 'Ticket', 'Hotel'] },
  { id: 'jobs', title: 'Jobs & Work', color: '#0F766E', soft: '#E7F4F2', icon: 'obj:laptop', diagramWords: ['Teacher', 'Chef', 'Engineer', 'Nurse', 'Office', 'Team'] },
  { id: 'school', title: 'School & Study', color: '#0369A1', soft: '#E8F3FA', icon: 'obj:book', diagramWords: ['Book', 'Pen', 'English', 'Math', 'Science', 'Read'] },
  { id: 'tech', title: 'Tech & Phone', color: '#0369A1', soft: '#E8F3FA', icon: 'obj:phone', diagramWords: ['Laptop', 'Phone', 'Camera', 'Wi-Fi', 'Screen', 'Search'] },
  { id: 'animals', title: 'Animals & Sea', color: '#047857', soft: '#E7F5EF', icon: 'atlas:lion', diagramWords: ['Dog', 'Cat', 'Lion', 'Whale', 'Bird', 'Turtle'] },
  { id: 'weather', title: 'Weather & Earth', color: '#0284C7', soft: '#E0F2FE', icon: 'atlas:sun', diagramWords: ['Sun', 'Cloud', 'Rain', 'Snow', 'Mountain', 'Ocean'] },
  { id: 'garden', title: 'Garden & Tools', color: '#4D7C0F', soft: '#EFF6E3', icon: 'vb:watering_can', diagramWords: ['Tree', 'Flower', 'Grass', 'Hose', 'Hammer', 'Ladder'] },
  { id: 'sports', title: 'Sports & Fun', color: '#6D28D9', soft: '#F2EDFD', icon: 'sport:soccer', diagramWords: ['Soccer', 'Tennis', 'Swimming', 'Running', 'Music', 'Guitar'] },
  { id: 'actions', title: 'Daily Actions', color: '#C2410C', soft: '#FCF0E9', icon: 'abil:jump', diagramWords: ['Go', 'Walk', 'Eat', 'Speak', 'Read', 'Help out'] },
  { id: 'describing', title: 'Colors & Words', color: '#BE123C', soft: '#FCEDF0', icon: 'atlas:rainbow', diagramWords: ['Big', 'Small', 'Fast', 'Slow', 'Red', 'Blue'] },
];

const RAW_BY_TOPIC: Record<VocabTopicId, readonly RawVocabTuple[]> = {
  basics: VOCABS_PACK_A.basics ?? [],
  family: VOCABS_PACK_A.family ?? [],
  body: VOCABS_PACK_A.body ?? [],
  health: VOCABS_PACK_A.health ?? [],
  house: VOCABS_PACK_A.house ?? [],
  food: VOCABS_PACK_A.food ?? [],
  fruit: VOCABS_PACK_A.fruit ?? [],
  clothes: VOCABS_PACK_B.clothes ?? [],
  shopping: VOCABS_PACK_B.shopping ?? [],
  town: VOCABS_PACK_B.town ?? [],
  travel: VOCABS_PACK_B.travel ?? [],
  jobs: VOCABS_PACK_B.jobs ?? [],
  school: VOCABS_PACK_B.school ?? [],
  tech: VOCABS_PACK_B.tech ?? [],
  animals: VOCABS_PACK_C.animals ?? [],
  weather: VOCABS_PACK_C.weather ?? [],
  garden: VOCABS_PACK_C.garden ?? [],
  sports: VOCABS_PACK_C.sports ?? [],
  actions: VOCABS_PACK_C.actions ?? [],
  describing: VOCABS_PACK_C.describing ?? [],
};

export const ALL_1500_VOCABS: VocabWord1500[] = VOCAB_TOPICS.flatMap((topic) =>
  RAW_BY_TOPIC[topic.id].map(([word, hint, icon, uk], idx) => ({
    id: `${topic.id}-${idx + 1}`,
    topicId: topic.id,
    topicTitle: topic.title,
    word,
    hint,
    icon,
    uk,
  }))
);
