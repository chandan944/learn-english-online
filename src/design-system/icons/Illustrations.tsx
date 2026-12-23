import React from 'react';

/** Minimal geometric line-art schematic for the upcoming Visual Game Lab */
export const GameLabSchematic: React.FC = () => (
  <svg
    viewBox="0 0 360 190"
    fill="none"
    className="preview-schematic"
    aria-hidden="true"
  >
    <rect x="12" y="16" width="336" height="158" rx="14" fill="#FFFFFF" stroke="#E6E2D8" />
    {/* Interlocking grammar puzzle tiles */}
    <path
      d="M36 62C36 56.477 40.477 52 46 52H118C123.523 52 128 56.477 128 62V74H136C141 74 144 77.5 144 82C144 86.5 141 90 136 90H128V102C128 107.523 123.523 112 118 112H46C40.477 112 36 107.523 36 102V62Z"
      fill="#E7F4F2"
      stroke="#0F766E"
      strokeWidth="1.5"
    />
    <rect x="54" y="76" width="56" height="12" rx="6" fill="#0F766E" opacity="0.22" />
    <path
      d="M150 62C150 56.477 154.477 52 160 52H214C219.523 52 224 56.477 224 62V74H232C237 74 240 77.5 240 82C240 86.5 237 90 232 90H224V102C224 107.523 219.523 112 214 112H160C154.477 112 150 107.523 150 102V90H156C160 90 163 86.5 163 82C163 77.5 160 74 156 74H150V62Z"
      fill="#FCF0E9"
      stroke="#C2410C"
      strokeWidth="1.5"
    />
    <rect x="171" y="76" width="38" height="12" rx="6" fill="#C2410C" opacity="0.24" />
    <rect x="246" y="52" width="78" height="60" rx="10" fill="#F2EDFD" stroke="#6D28D9" strokeWidth="1.5" strokeDasharray="4 4" />
    <rect x="266" y="76" width="38" height="12" rx="6" fill="#6D28D9" opacity="0.2" />
    {/* Timeline footer */}
    <rect x="36" y="136" width="288" height="6" rx="3" fill="#EFECE5" />
    <rect x="36" y="136" width="112" height="6" rx="3" fill="#171714" />
    <circle cx="148" cy="139" r="5" fill="#FFFFFF" stroke="#171714" strokeWidth="2" />
  </svg>
);

/** Minimal geometric schematic for learner profiles and friend graph */
export const FriendsSchematic: React.FC = () => (
  <svg
    viewBox="0 0 360 190"
    fill="none"
    className="preview-schematic"
    aria-hidden="true"
  >
    <rect x="12" y="16" width="336" height="158" rx="14" fill="#FFFFFF" stroke="#E6E2D8" />
    <path d="M108 92H252M180 56V132" stroke="#DDD8CE" strokeWidth="1.5" strokeDasharray="4 4" />
    <rect x="34" y="64" width="114" height="56" rx="12" fill="#FAF9F6" stroke="#DDD8CE" />
    <circle cx="62" cy="92" r="14" fill="#E7F4F2" stroke="#0F766E" strokeWidth="1.5" />
    <rect x="86" y="81" width="44" height="8" rx="4" fill="#171714" opacity="0.8" />
    <rect x="86" y="95" width="30" height="6" rx="3" fill="#989388" opacity="0.55" />

    <rect x="212" y="64" width="114" height="56" rx="12" fill="#FAF9F6" stroke="#DDD8CE" />
    <circle cx="240" cy="92" r="14" fill="#E8F3FA" stroke="#0369A1" strokeWidth="1.5" />
    <rect x="264" y="81" width="44" height="8" rx="4" fill="#171714" opacity="0.8" />
    <rect x="264" y="95" width="34" height="6" rx="3" fill="#989388" opacity="0.55" />

    <circle cx="180" cy="92" r="18" fill="#171714" />
    <path d="M174 92H186M180 86V98" stroke="#FAF9F6" strokeWidth="2" strokeLinecap="round" />

    <rect x="132" y="136" width="96" height="20" rx="10" fill="#EFF6E3" stroke="#CBE0AB" />
    <rect x="150" y="143" width="60" height="6" rx="3" fill="#4D7C0F" opacity="0.4" />
  </svg>
);

/** Minimal geometric schematic for social chat with contextual unit prompts */
export const ChatSchematic: React.FC = () => (
  <svg
    viewBox="0 0 360 190"
    fill="none"
    className="preview-schematic"
    aria-hidden="true"
  >
    <rect x="12" y="16" width="336" height="158" rx="14" fill="#FFFFFF" stroke="#E6E2D8" />
    {/* Prompt header pill */}
    <rect x="34" y="34" width="292" height="30" rx="9" fill="#E7F4F2" stroke="#B8DDD7" />
    <circle cx="52" cy="49" r="5" fill="#0F766E" />
    <rect x="66" y="45" width="132" height="8" rx="4" fill="#0F766E" opacity="0.35" />
    {/* Incoming bubble */}
    <rect x="34" y="78" width="166" height="34" rx="10" fill="#F3F1EB" />
    <rect x="48" y="91" width="124" height="8" rx="4" fill="#736F65" opacity="0.45" />
    {/* Outgoing bubble */}
    <rect x="160" y="122" width="166" height="34" rx="10" fill="#171714" />
    <rect x="176" y="135" width="114" height="8" rx="4" fill="#FAF9F6" opacity="0.7" />
  </svg>
);
