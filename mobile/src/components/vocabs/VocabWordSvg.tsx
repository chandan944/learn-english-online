import React from 'react';
import { Wave01WordSvg } from './Wave01SvgSet';
import { Wave02WordSvg } from './Wave02SvgSet';

interface VocabWordSvgProps {
  svgKey: string;
  size?: number;
}

export const VocabWordSvg: React.FC<VocabWordSvgProps> = ({
  svgKey,
  size = 56,
}) => {
  if (
    svgKey.startsWith('c4:') ||
    svgKey.startsWith('c5:') ||
    svgKey.startsWith('c6:')
  ) {
    return <Wave02WordSvg svgKey={svgKey} size={size} />;
  }
  return <Wave01WordSvg svgKey={svgKey} size={size} />;
};
