// src/webparts/birthdayCountdown/components/IBirthdayCountdownProps.ts

import { IBirthday } from './IBirthday';

export interface IBirthdayCountdownProps {
  title: string;
  birthdays: IBirthday[];
}