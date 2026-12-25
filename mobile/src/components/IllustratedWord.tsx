import React, { memo } from 'react';
import { AtlasSvg, type AtlasSvgId } from './AtlasVisuals';
import {
  AbilitySvg,
  SubjectSvg,
  type AbilityId,
  type SubjectId,
} from './Chapter7Visuals';
import {
  HobbySvg,
  InstrumentSvg,
  SportSvg,
  VenueSvg,
  type HobbyId,
  type InstrumentId,
  type SportId,
  type VenueId,
} from './Chapter6Visuals';
import {
  ClothingSvg,
  MaterialSvg,
  type ClothingId,
  type MaterialId,
} from './ClothesShopVisuals';
import {
  ContainerSvg,
  FoodItemSvg,
  HomeItemSvg,
  type ContainerId,
  type FoodId,
  type HomeItemId,
} from './HomeFoodVisuals';
import { ObjectSvg, type ObjectId } from './ObjectSvg';
import { ScenerySvg, TownPlaceSvg, type PlaceId, type SceneryId } from './TownVisuals';
import { VocabThemeSvg, type VocabSvgId } from './VocabThemeSvg';

export type WordIconRef =
  | `obj:${ObjectId}`
  | `town:${PlaceId}`
  | `scene:${SceneryId}`
  | `home:${HomeItemId}`
  | `food:${FoodId}`
  | `cont:${ContainerId}`
  | `cloth:${ClothingId}`
  | `mat:${MaterialId}`
  | `sport:${SportId}`
  | `venue:${VenueId}`
  | `hobby:${HobbyId}`
  | `inst:${InstrumentId}`
  | `abil:${AbilityId}`
  | `subj:${SubjectId}`
  | `atlas:${AtlasSvgId}`
  | `vb:${VocabSvgId}`;

/** Unified SVG illustration resolver across all 200+ custom vector visuals. */
export const IllustratedWordSvg: React.FC<{ icon: WordIconRef; size?: number }> = memo(({
  icon,
  size = 54,
}) => {
  const [group, id] = icon.split(':') as [string, string];
  switch (group) {
    case 'obj':
      return <ObjectSvg id={id as ObjectId} size={size} />;
    case 'town':
      return <TownPlaceSvg id={id as PlaceId} size={size} />;
    case 'scene':
      return <ScenerySvg id={id as SceneryId} size={size} />;
    case 'home':
      return <HomeItemSvg id={id as HomeItemId} size={size} />;
    case 'food':
      return <FoodItemSvg id={id as FoodId} size={size} />;
    case 'cont':
      return <ContainerSvg id={id as ContainerId} size={size} />;
    case 'cloth':
      return <ClothingSvg id={id as ClothingId} size={size} />;
    case 'mat':
      return <MaterialSvg id={id as MaterialId} size={size} />;
    case 'sport':
      return <SportSvg id={id as SportId} size={size} />;
    case 'venue':
      return <VenueSvg id={id as VenueId} size={size} />;
    case 'hobby':
      return <HobbySvg id={id as HobbyId} size={size} />;
    case 'inst':
      return <InstrumentSvg id={id as InstrumentId} size={size} />;
    case 'abil':
      return <AbilitySvg id={id as AbilityId} size={size} />;
    case 'subj':
      return <SubjectSvg id={id as SubjectId} size={size} />;
    case 'vb':
      return <VocabThemeSvg id={id as VocabSvgId} size={size} />;
    case 'atlas':
    default:
      return <AtlasSvg id={id as AtlasSvgId} size={size} />;
  }
});
