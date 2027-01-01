import { DomainValidationException } from '#shared/domain/validation/DomainValidationException';

export const require = (condition: boolean, message: string) => {
  if (!condition) throw new DomainValidationException(message);
};
