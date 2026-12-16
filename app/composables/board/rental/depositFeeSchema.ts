import { number as yupNumber } from 'yup';

export const depositFeeSchema = yupNumber()
  .label('deposit fee')
  .required()
  .min(0)
  .integer('Deposit fee must be a whole number.');
