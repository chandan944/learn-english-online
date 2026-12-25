import React, { memo } from 'react';
import { Wave01WordSvg } from './Wave01SvgSet';
import { Wave02WordSvg } from './Wave02SvgSet';
import { Wave03WordSvg } from './Wave03SvgSet';
import { Wave04WordSvg } from './Wave04SvgSet';
import { Wave05WordSvg } from './Wave05SvgSet';
import { Wave06WordSvg } from './Wave06SvgSet';
import { Wave07WordSvg } from './Wave07SvgSet';
import { Wave08WordSvg } from './Wave08SvgSet';
import { Wave09WordSvg } from './Wave09SvgSet';
import { Wave10WordSvg } from './Wave10SvgSet';
import { Wave11WordSvg } from './Wave11SvgSet';
import { Wave12WordSvg } from './Wave12SvgSet';

interface VocabWordSvgProps {
  svgKey: string;
  size?: number;
}

export const VocabWordSvg: React.FC<VocabWordSvgProps> = memo(({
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
  if (
    svgKey.startsWith('c7:') ||
    svgKey.startsWith('c8:') ||
    svgKey.startsWith('c9:')
  ) {
    return <Wave03WordSvg svgKey={svgKey} size={size} />;
  }
  if (
    svgKey.startsWith('c10:') ||
    svgKey.startsWith('c11:') ||
    svgKey.startsWith('c12:')
  ) {
    return <Wave04WordSvg svgKey={svgKey} size={size} />;
  }
  if (
    svgKey.startsWith('c13:') ||
    svgKey.startsWith('c14:') ||
    svgKey.startsWith('c15:')
  ) {
    return <Wave05WordSvg svgKey={svgKey} size={size} />;
  }
  if (
    svgKey.startsWith('c16:') ||
    svgKey.startsWith('c17:') ||
    svgKey.startsWith('c18:')
  ) {
    return <Wave06WordSvg svgKey={svgKey} size={size} />;
  }
  if (
    svgKey.startsWith('c19:') ||
    svgKey.startsWith('c20:') ||
    svgKey.startsWith('c21:')
  ) {
    return <Wave07WordSvg svgKey={svgKey} size={size} />;
  }
  if (
    svgKey.startsWith('c22:') ||
    svgKey.startsWith('c23:') ||
    svgKey.startsWith('c24:')
  ) {
    return <Wave08WordSvg svgKey={svgKey} size={size} />;
  }
  if (
    svgKey.startsWith('c25:') ||
    svgKey.startsWith('c26:') ||
    svgKey.startsWith('c27:')
  ) {
    return <Wave09WordSvg svgKey={svgKey} size={size} />;
  }
  if (
    svgKey.startsWith('c28:') ||
    svgKey.startsWith('c29:') ||
    svgKey.startsWith('c30:')
  ) {
    return <Wave10WordSvg svgKey={svgKey} size={size} />;
  }
  if (
    svgKey.startsWith('c31:') ||
    svgKey.startsWith('c32:') ||
    svgKey.startsWith('c33:')
  ) {
    return <Wave11WordSvg svgKey={svgKey} size={size} />;
  }
  if (
    svgKey.startsWith('c34:') ||
    svgKey.startsWith('c35:') ||
    svgKey.startsWith('c36:')
  ) {
    return <Wave12WordSvg svgKey={svgKey} size={size} />;
  }
  return <Wave01WordSvg svgKey={svgKey} size={size} />;
});
