import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import type { ModularVocabEntry } from '../../data/vocabs/types';
import { resolveVocabImage } from '../../data/vocabs/mediaIndex';
import { MediaImage } from '../MediaImage';
import { VocabWordSvg } from './VocabWordSvg';

interface VocabArtworkProps {
  entry: Pick<ModularVocabEntry, 'id' | 'svg' | 'img'>;
  size: number;
  fallbackSize?: number;
  borderRadius?: number;
}

export const VocabArtwork: React.FC<VocabArtworkProps> = memo(
  function VocabArtwork({ entry, size, fallbackSize, borderRadius = 10 }) {
    const cdnPath = resolveVocabImage(entry);
    const svgSz = fallbackSize ?? Math.round(size * 0.84);

    if (!cdnPath) {
      return <VocabWordSvg svgKey={entry.svg} size={svgSz} />;
    }

    return (
      <View style={[styles.frame, { width: size, height: size, borderRadius }]}>
        <MediaImage
          cdnPath={cdnPath}
          size={size}
          borderRadius={borderRadius}
          contentFit="contain"
          backgroundColor="#FFFFFF"
          fallback={<VocabWordSvg svgKey={entry.svg} size={svgSz} />}
        />
      </View>
    );
  }
);

const styles = StyleSheet.create({
  frame: {
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
