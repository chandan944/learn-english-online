import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { tapHaptic } from '../core/adapters';
import { downloadOfflinePack, loadOfflinePacks } from '../core/mediaAssets';
import { COLORS, RADIUS } from '../theme/tokens';
import { IconCheck } from './Icons';

interface OfflinePackBarProps {
  packId: string;
  label: string;
  paths: (string | null | undefined)[];
  accentColor?: string;
}

export const OfflinePackBar: React.FC<OfflinePackBarProps> = ({
  packId,
  label,
  paths,
  accentColor = COLORS.foundations,
}) => {
  const [savedCount, setSavedCount] = useState<number | null>(null);
  const [busy, setBusy] = useState<{ done: number; total: number } | null>(null);

  const uniqueCount = new Set(paths.filter((p): p is string => Boolean(p && p.trim()))).size;

  useEffect(() => {
    let active = true;
    void loadOfflinePacks().then((map) => {
      if (!active) return;
      setSavedCount(map[packId]?.count ?? null);
    });
    return () => {
      active = false;
    };
  }, [packId]);

  if (uniqueCount === 0) return null;

  const isSaved = savedCount !== null && savedCount >= Math.max(1, Math.floor(uniqueCount * 0.9));

  const startDownload = async () => {
    if (busy) return;
    tapHaptic('light');
    setBusy({ done: 0, total: uniqueCount });
    const res = await downloadOfflinePack(packId, paths, (done, total) => {
      setBusy({ done, total });
    });
    setBusy(null);
    if (res.ok > 0) {
      tapHaptic('success');
      setSavedCount(res.ok);
    }
  };

  return (
    <View style={styles.bar}>
      <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
        <Text style={styles.title} numberOfLines={1}>
          {label}
        </Text>
        <Text style={styles.sub} numberOfLines={2}>
          {busy
            ? `Saving ${busy.done}/${busy.total} visuals...`
            : isSaved
              ? `Saved offline (${savedCount} visuals)`
              : `${uniqueCount} crisp PDF visuals · Cache offline`}
        </Text>
      </View>

      <Pressable
        style={[
          styles.btn,
          isSaved
            ? { backgroundColor: '#ECFDF5', borderColor: '#A7F3D0' }
            : { backgroundColor: accentColor, borderColor: accentColor },
          busy && { opacity: 0.7 },
        ]}
        disabled={Boolean(busy)}
        onPress={startDownload}
      >
        {isSaved && <IconCheck size={13} color={COLORS.foundations} />}
        <Text
          style={[
            styles.btnTxt,
            { color: isSaved ? COLORS.foundations : '#FFFFFF' },
          ]}
        >
          {busy ? `${Math.round((busy.done / Math.max(1, busy.total)) * 100)}%` : isSaved ? 'Offline ✓' : 'Save Offline'}
        </Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.canvas,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  title: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.ink,
  },
  sub: {
    fontSize: 11,
    color: COLORS.inkSecondary,
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    flexShrink: 0,
  },
  btnTxt: {
    fontSize: 11.5,
    fontWeight: '700',
  },
});
