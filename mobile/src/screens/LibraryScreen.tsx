import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconBook } from '../components/Icons';
import { LIBRARY_BOOKS } from '../data/books';
import { COLORS, RADIUS } from '../theme/tokens';
import { ui } from '../theme/ui';

export const LibraryScreen: React.FC = () => (
  <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
    <View style={{ gap: 4 }}>
      <Text style={ui.kicker}>Curriculum Archive</Text>
      <Text style={ui.screenTitle}>Source Library</Text>
      <Text style={ui.screenSub}>
        8 unique PDF volumes converted into tiny offline packs. Raw PDFs never ship inside the app.
      </Text>
    </View>

    <View style={styles.kpiRow}>
      {[
        ['8', 'Books'],
        ['48', 'L1 Units'],
        ['71+', 'Vocab'],
        ['$0', 'CDN'],
      ].map(([val, label]) => (
        <View key={label} style={styles.kpiCard}>
          <Text style={styles.kpiVal}>{val}</Text>
          <Text style={styles.kpiLabel}>{label}</Text>
        </View>
      ))}
    </View>

    {LIBRARY_BOOKS.map((book) => (
      <View key={book.id} style={[ui.card, { gap: 8 }]}>
        <View style={styles.top}>
          <View style={styles.iconBox}>
            <IconBook size={18} color={COLORS.foundations} />
          </View>
          <View
            style={[
              ui.badge,
              book.status === 'mapped' && {
                backgroundColor: COLORS.foundationsSoft,
                borderColor: COLORS.foundationsBorder,
              },
            ]}
          >
            <Text
              style={[
                ui.badgeText,
                book.status === 'mapped' && { color: COLORS.foundations },
              ]}
            >
              {book.stageLabel}
            </Text>
          </View>
        </View>
        <Text style={styles.title}>{book.title}</Text>
        <Text style={styles.sub}>{book.subtitle}</Text>
        <View style={styles.tags}>
          {book.highlights.map((h) => (
            <View key={h} style={styles.tag}>
              <Text style={styles.tagText}>{h}</Text>
            </View>
          ))}
        </View>
        <View style={styles.foot}>
          <Text style={styles.footText} numberOfLines={1}>
            {book.fileName}
          </Text>
          <Text style={styles.footText}>{book.sizeLabel}</Text>
        </View>
      </View>
    ))}
  </ScrollView>
);

const styles = StyleSheet.create({
  scroll: { padding: 16, paddingBottom: 28, gap: 12 },
  kpiRow: { flexDirection: 'row', gap: 8 },
  kpiCard: { flex: 1, backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderSubtle, borderRadius: RADIUS.md, paddingVertical: 11, alignItems: 'center' },
  kpiVal: { fontSize: 18, fontWeight: '700', color: COLORS.ink },
  kpiLabel: { fontSize: 10.5, color: COLORS.inkTertiary, marginTop: 1 },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  iconBox: { width: 36, height: 36, borderRadius: RADIUS.sm, backgroundColor: COLORS.foundationsSoft, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 15, fontWeight: '700', color: COLORS.ink },
  sub: { fontSize: 13, color: COLORS.inkSecondary },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  tag: { backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle, borderRadius: RADIUS.pill, paddingHorizontal: 8, paddingVertical: 3 },
  tagText: { fontSize: 11, color: COLORS.inkSecondary },
  foot: { flexDirection: 'row', justifyContent: 'space-between', paddingTop: 8, borderTopWidth: 1, borderTopColor: COLORS.borderSubtle },
  footText: { fontSize: 11, color: COLORS.inkTertiary },
});
