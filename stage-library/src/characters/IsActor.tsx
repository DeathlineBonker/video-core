import React from 'react';
import {CharacterEngine, type CharacterSkin} from './CharacterEngine';
import type {CharacterActorProps, CharacterExpression, CharacterPose} from './types';

/** Backward-compatible aliases; now the full canonical standard. */
export type IsPose = CharacterPose;
export type IsExpression = CharacterExpression;
export type IsActorProps = CharacterActorProps;

const IS_SKIN: CharacterSkin = {
  skin: '#FCD6B0', skinShade: '#E8B68C',
  hair: '#1E1B19', hairLight: '#4A4038',
  shirt: '#3F5244', shirtShade: '#2B3B30', shirtLight: '#68806C',
  pants: '#2A2825', pantsShade: '#1C1A18',
  shoes: '#1C1A18', accent: '#A84838',
  hairStyle: 'short', glasses: true, label: 'IS',
};

/** IS mascot skin over the canonical engine: inherits 20 poses / 13 expressions / 13 visemes. */
export const IsActor: React.FC<CharacterActorProps> = (props) => (
  <CharacterEngine {...props} skin={IS_SKIN} />
);
