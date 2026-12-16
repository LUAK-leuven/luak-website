import { string as yupString } from 'yup';

const phoneRegExp =
  /^\+((?:9[679]|8[035789]|6[789]|5[90]|42|3[578]|2[1-689])|9[0-58]|8[1246]|6[0-6]|5[1-8]|4[013-9]|3[0-469]|2[70]|7|1)(?:\W*\d){0,13}\d$/;

export const yup_phone = yupString().matches(
  phoneRegExp,
  'Format of the phone number is incorrect.',
);

export const yup_password = yupString().min(8);

export const nonEmptyString = (label: string) =>
  yupString()
    .required(`${label} is required`)
    .test(
      'not-empty',
      `${label} cannot be empty`,
      (value) => !!value && value.trim().length > 0,
    );
