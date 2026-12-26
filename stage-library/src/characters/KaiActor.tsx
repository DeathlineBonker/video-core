import React from 'react';
import {CharacterEngine, type CharacterSkin} from './CharacterEngine';
import type {CharacterActorProps, CharacterExpression, CharacterPose} from './types';

export type KaiPose = CharacterPose;
export type KaiExpression = CharacterExpression;
export type KaiActorProps = CharacterActorProps;

const KAI_SKIN: CharacterSkin = {
  skin: '#FCD6B0', skinShade: '#E8B68C',
  hair: '#1E1B19', hairLight: '#4A4038',
  shirt: '#A84838', shirtShade: '#803428', shirtLight: '#C46250',
  pants: '#263240', pantsShade: '#1A222C',
  shoes: '#F6F1E6', accent: '#3F5244',
  hairStyle: 'spiky', headphones: true,
};

/** Kai skin (spiky hair + headphones) over the canonical engine. */
export const KaiActor: React.FC<CharacterActorProps> = (props) => (
  <CharacterEngine {...props} skin={KAI_SKIN} />
);
