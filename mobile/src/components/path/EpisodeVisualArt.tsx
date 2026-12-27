import React, { memo } from 'react';
import { Image, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { PATH_SCENE_ART, type PathSceneArtId } from '../../data/path120/pathArt';
import type { EpisodeMechanic, VisualCue } from '../../data/path120/types';
import { COLORS, FONTS, RADIUS } from '../../theme/tokens';
import { IllustratedWordSvg, type WordIconRef } from '../IllustratedWord';
import { MediaImage } from '../MediaImage';

interface EpisodeVisualArtProps {
  visual?: VisualCue | { scene?: PathSceneArtId; svg?: WordIconRef; cdnImg?: string };
  fallbackSvg?: WordIconRef;
  size?: number;
  borderRadius?: number;
  style?: StyleProp<ViewStyle>;
}

/**
 * Renders an illustrated thumbnail seamlessly:
 * 1) Bundled DK WebP scene (offline-instant) if provided
 * 2) Verified R2 CDN illustration with crisp SVG fallback if cdnImg provided
 * 3) Bespoke IllustratedWordSvg vector illustration
 */
export const EpisodeVisualArt: React.FC<EpisodeVisualArtProps> = memo(function EpisodeVisualArt({
  visual,
  fallbackSvg = 'obj:book',
  size = 56,
  borderRadius = 14,
  style,
}) {
  const sceneKey = visual?.scene;
  const cdnImg = visual?.cdnImg;
  const svgIcon = visual?.svg ?? fallbackSvg;

  if (sceneKey && PATH_SCENE_ART[sceneKey]) {
    return (
      <View style={[styles.frame, { width: size, height: size, borderRadius }, style]}>
        <Image
          source={PATH_SCENE_ART[sceneKey]}
          style={{ width: size - 4, height: size - 4, borderRadius: Math.max(4, borderRadius - 3) }}
          resizeMode="contain"
        />
      </View>
    );
  }

  if (cdnImg) {
    return (
      <View style={[styles.frame, { width: size, height: size, borderRadius }, style]}>
        <MediaImage
          cdnPath={cdnImg}
          size={size - 4}
          borderRadius={Math.max(4, borderRadius - 3)}
          contentFit="contain"
          backgroundColor="#FFFFFF"
          fallback={<IllustratedWordSvg icon={svgIcon} size={Math.round(size * 0.78)} />}
        />
      </View>
    );
  }

  return (
    <View style={[styles.frame, { width: size, height: size, borderRadius }, style]}>
      <IllustratedWordSvg icon={svgIcon} size={Math.round(size * 0.8)} />
    </View>
  );
});

const MECHANIC_META: Record<EpisodeMechanic, { badge: string; color: string; bg: string }> = {
  jigsaw: { badge: 'Jigsaw', color: '#047857', bg: '#DCFCE7' },
  timeline: { badge: 'Timeline', color: '#0369A1', bg: '#E0F2FE' },
  flip: { badge: 'Flip Lab', color: '#7C3AED', bg: '#EDE9FE' },
  spectrum: { badge: 'Scale', color: '#B45309', bg: '#FEF3C7' },
  contrast: { badge: 'Compare', color: '#0F766E', bg: '#CCFBF1' },
  comic: { badge: 'Comic', color: '#C2410C', bg: '#FFEDD5' },
  flowchart: { badge: 'Builder', color: '#4338CA', bg: '#E0E7FF' },
  scene_board: { badge: 'Scenes', color: '#BE185D', bg: '#FCE7F3' },
};

export function getMechanicBadgeMeta(mechanic?: EpisodeMechanic) {
  return MECHANIC_META[mechanic ?? 'jigsaw'];
}

export const MechanicTagChip: React.FC<{ mechanic?: EpisodeMechanic }> = memo(function MechanicTagChip({
  mechanic,
}) {
  const m = getMechanicBadgeMeta(mechanic);
  return (
    <View style={[styles.mechPill, { backgroundColor: m.bg }]}>
      <Text style={[styles.mechTxt, { color: m.color }]}>{m.badge}</Text>
    </View>
  );
});

const styles = StyleSheet.create({
  frame: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  mechPill: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: RADIUS.pill,
    alignSelf: 'flex-start',
  },
  mechTxt: {
    fontFamily: FONTS.monoBold,
    fontSize: 9.5,
    letterSpacing: 0.2,
  },
});
