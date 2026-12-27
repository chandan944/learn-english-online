import React, { useState } from 'react';
import { Image, type ImageContentFit, type ImageStyle } from 'expo-image';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { resolveMediaUri } from '../core/mediaAssets';

interface MediaImageProps {
  cdnPath?: string | null;
  size?: number;
  width?: number | `${number}%`;
  height?: number | `${number}%`;
  aspectRatio?: number;
  borderRadius?: number;
  contentFit?: ImageContentFit;
  backgroundColor?: string;
  style?: StyleProp<ViewStyle>;
  imageStyle?: StyleProp<ImageStyle>;
  fallback?: React.ReactNode;
}

export const MediaImage: React.FC<MediaImageProps> = ({
  cdnPath,
  size,
  width,
  height,
  aspectRatio,
  borderRadius = 10,
  contentFit = 'contain',
  backgroundColor = '#FFFFFF',
  style,
  imageStyle,
  fallback = null,
}) => {
  const [failedUri, setFailedUri] = useState<string | null>(null);
  const uri = resolveMediaUri(cdnPath);
  const failed = Boolean(uri && failedUri === uri);

  const dimStyle: ViewStyle = {
    width: width ?? size ?? '100%',
    height: height ?? size,
    aspectRatio: size || height ? undefined : aspectRatio,
    borderRadius,
    backgroundColor,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  };

  if (!uri || failed) {
    if (fallback) {
      return <View style={[dimStyle, style]}>{fallback}</View>;
    }
    return <View style={[dimStyle, styles.emptyBox, style]} />;
  }

  return (
    <View style={[dimStyle, style]}>
      <Image
        source={{ uri }}
        style={[StyleSheet.absoluteFill, imageStyle]}
        contentFit={contentFit}
        cachePolicy="memory-disk"
        transition={100}
        onError={() => setFailedUri(uri)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  emptyBox: {
    backgroundColor: '#F4F1EA',
  },
});
