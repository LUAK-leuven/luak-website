import { DomainValidationException } from '#shared/domain/validation/DomainValidationException';
import { getCurrentMembershipYear, type Membership } from '~/model/Membership';

export class LuakUser {
  private readonly memberships: Membership[];
  private readonly isBoard: boolean;

  readonly authenticated: boolean;

  static UnauthenticatedUser = () =>
    new LuakUser({ memberships: [], isBoard: false, authenticated: false });

  constructor(args: {
    memberships: Membership[];
    isBoard: boolean;
    authenticated: boolean;
  }) {
    this.memberships = args.memberships;
    this.isBoard = args.isBoard;
    this.authenticated = args.authenticated;

    this.validate();
  }

  private readonly validate = () => {
    if (!this.authenticated && (this.memberships.length > 0 || this.isBoard)) {
      throw new DomainValidationException();
    }
  };

  readonly hasActiveMembership = () => {
    return this.memberships.some((membership) => membership.isActive());
  };

  readonly getActiveMembership = (): Membership | undefined => {
    return this.memberships
      .filter((membership) => membership.isActive())
      .reduce<Membership | undefined>((result, membership) => {
        if (result === undefined) return membership;
        if (membership.membershipYear > result.membershipYear)
          return membership;
        else return result;
      }, undefined);
  };

  readonly getActiveMemberships = (): Membership[] => {
    return this.memberships.filter((membership) => membership.isActive());
  };

  readonly wasMemberLastYear = () => {
    const currentYear = getCurrentMembershipYear();
    return this.memberships.some(
      (membership) => membership.membershipYear === currentYear - 1,
    );
  };

  readonly isFirstTimeMember = () => this.memberships.length === 0;

  get permissions() {
    return {
      authenticated: this.authenticated,
      memberSection:
        this.hasActiveMembership() || this.wasMemberLastYear() || this.isBoard,
      boardSection: this.isBoard,
    };
  }
}
