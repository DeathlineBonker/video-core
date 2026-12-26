import React from 'react';
import {CharacterEngine, type CharacterSkin} from './CharacterEngine';
import type {CharacterActorProps, CharacterExpression, CharacterPose} from './types';

export type NaraPose = CharacterPose;
export type NaraExpression = CharacterExpression;
export type NaraActorProps = CharacterActorProps;

const NARA_SKIN: CharacterSkin = {
  skin: '#FCD6B0', skinShade: '#E8B68C',
  hair: '#1E1B19', hairLight: '#4A4038',
  shirt: '#F6F1E6', shirtShade: '#DAD0BC', shirtLight: '#FFFFFF',
  pants: '#3F5244', pantsShade: '#2B3B30',
  shoes: '#1C1A18', accent: '#803428',
  hairStyle: 'long', binder: true,
};

/** Nara skin (long hair + archival binder) over the canonical engine. */
export const NaraActor: React.FC<CharacterActorProps> = (props) => (
  <CharacterEngine {...props} skin={NARA_SKIN} />
);
