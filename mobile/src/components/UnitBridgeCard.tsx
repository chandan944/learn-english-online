import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { getUnitBridge } from '../i18n/curriculum/resolveLevel1';
import { useI18n } from '../i18n/I18nContext';
import { LANGUAGE_TRACKS } from '../i18n/types';
import { COLORS, RADIUS } from '../theme/tokens';
import { IconVolume } from './Icons';

interface UnitBridgeCardProps {
  code: string;
  compact?: boolean;
}

export const UnitBridgeCard: React.FC<UnitBridgeCardProps> = ({ code, compact = false }) => {
  const { sourceLang, showNativeHints, nativeTextStyle, t, speakTarget, speakNative } = useI18n();
  const [expanded, setExpanded] = useState(!compact);

  if (sourceLang === 'en' || !showNativeHints) return null;

  const bridge = getUnitBridge(code, sourceLang, true);
  if (!bridge) return null;

  const meta = LANGUAGE_TRACKS[sourceLang];
  const badgeMap: Partial<Record<typeof sourceLang, string>> = {
    hi: t('unitBridgeBadgeHi'),
    de: t('unitBridgeBadgeDe'),
    zh: t('unitBridgeBadgeZh'),
    es: t('unitBridgeBadgeEs'),
    ar: t('unitBridgeBadgeAr'),
    fr: t('unitBridgeBadgeFr'),
  };
  const badge = badgeMap[sourceLang] ?? meta.badge;

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: meta.soft,
          borderColor: meta.accent,
        },
      ]}
    >
      <Pressable
        style={styles.headRow}
        onPress={() => setExpanded((prev) => !prev)}
        hitSlop={6}
      >
        <View style={{ flex: 1, gap: 3 }}>
          <Text style={[styles.badge, { color: meta.accent }]}>{badge}</Text>
          <Text style={[styles.title, nativeTextStyle]}>{bridge.title}</Text>
        </View>
        <Text style={[styles.toggleTxt, { color: meta.accent }]}>
          {expanded ? '−' : '+'}
        </Text>
      </Pressable>

      {expanded && (
        <View style={styles.body}>
          <Text style={[styles.rule, nativeTextStyle]}>{bridge.rule}</Text>

          <Pressable
            style={styles.exampleBox}
            onPress={() => speakTarget(bridge.exampleEn)}
          >
            <View style={{ flex: 1, gap: 3 }}>
              <Text style={styles.exampleEn}>{bridge.exampleEn}</Text>
              <Text style={[styles.exampleNative, nativeTextStyle, { color: meta.accent }]}>
                {bridge.exampleNative}
              </Text>
            </View>
            <View style={styles.audioRow}>
              <Pressable
                style={[styles.speakChip, { borderColor: COLORS.borderDefault }]}
                onPress={() => speakTarget(bridge.exampleEn)}
                hitSlop={6}
              >
                <IconVolume size={14} color={COLORS.foundations} />
                <Text style={styles.speakTag}>EN</Text>
              </Pressable>
              <Pressable
                style={[styles.speakChip, { borderColor: meta.accent }]}
                onPress={() => speakNative(bridge.exampleNative)}
                hitSlop={6}
              >
                <IconVolume size={14} color={meta.accent} />
                <Text style={[styles.speakTag, { color: meta.accent }]}>
                  {sourceLang.toUpperCase()}
                </Text>
              </Pressable>
            </View>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    padding: 12,
    gap: 8,
  },
  headRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  badge: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.7,
  },
  title: {
    fontSize: 14.5,
    lineHeight: 21,
    fontWeight: '700',
    color: COLORS.ink,
  },
  toggleTxt: {
    fontSize: 18,
    fontWeight: '800',
    paddingHorizontal: 4,
  },
  body: {
    gap: 9,
  },
  rule: {
    fontSize: 13,
    lineHeight: 20,
    color: COLORS.inkSecondary,
  },
  exampleBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 10,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  exampleEn: {
    fontSize: 13.5,
    lineHeight: 19,
    fontWeight: '700',
    color: COLORS.ink,
  },
  exampleNative: {
    fontSize: 12.5,
    lineHeight: 19,
    fontWeight: '600',
  },
  audioRow: {
    gap: 5,
  },
  speakChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.canvas,
    borderWidth: 1,
  },
  speakTag: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.foundations,
  },
});
