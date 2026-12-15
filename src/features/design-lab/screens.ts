import type { ComponentType } from 'react';
import type { OptionId, ScreenId } from './labConfig';
import { OptionAArithmetic, OptionACode, OptionAHome } from './options/OptionA';
import { OptionBArithmetic, OptionBCode, OptionBHome } from './options/OptionB';
import { OptionCArithmetic, OptionCCode, OptionCHome } from './options/OptionC';
import { OptionDArithmetic, OptionDCode, OptionDHome } from './options/OptionD';

export const SCREENS: Record<OptionId, Record<ScreenId, ComponentType>> = {
  a: { home: OptionAHome, arithmetic: OptionAArithmetic, code: OptionACode },
  b: { home: OptionBHome, arithmetic: OptionBArithmetic, code: OptionBCode },
  c: { home: OptionCHome, arithmetic: OptionCArithmetic, code: OptionCCode },
  d: { home: OptionDHome, arithmetic: OptionDArithmetic, code: OptionDCode },
};
