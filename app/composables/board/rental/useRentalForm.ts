import { toTypedSchema } from '@vee-validate/yup';
import { useForm } from 'vee-validate';

import type { RentalItemWithAvailability } from '#shared/api/rest/availability';
import type { GearItemId } from '#shared/api/rest/gear';
import type { DepositFee } from '#shared/api/rest/rental/DepositFee';
import type { RentalItemId } from '#shared/api/rest/rentalItem';
import type { TopoId } from '#shared/api/rest/topo';
import type { UserId } from '#shared/api/rest/user';
import type { PaymentMethod } from '#shared/types/rental';
import { createRentalFormSchema } from '~/composables/board/rental/rentalFormSchema';
import type { Partial2 } from '~/utils/typeUtils';

type RentalFormState = {
  memberId: UserId | 'non-user';
  contactInfo:
    | {
        fullName: string;
        email: string | undefined;
        phone: string | undefined;
      }
    | undefined;
  dateBorrow: string;
  dateReturn: string;
  gear: Record<GearItemId, number>;
  topos: Record<TopoId, number>;
  depositFee: DepositFee;
  paymentMethod: PaymentMethod;
  comments: string | undefined;
};

export const useRentalForm = (
  initialState: Partial2<RentalFormState>,
  allGear: RentalItemWithAvailability[],
  allTopos: RentalItemWithAvailability[],
) => {
  const formSchema = createRentalFormSchema({
    allGear,
    allTopos,
  });

  const {
    meta,
    handleSubmit,
    errors,
    validateField,
    values,
    defineField,
    setFieldValue,
    isSubmitting,
  } = useForm({
    validationSchema: toTypedSchema(formSchema),
    // @ts-expect-error again exact optionals being annoying
    initialValues: {
      memberId: initialState.memberId,
      contactInfo: initialState.contactInfo,
      dateBorrow: initialState.dateBorrow,
      dateReturn: initialState.dateReturn,
      gear: initialState.gear ?? {},
      topos: initialState.topos ?? {},
      depositFee: initialState.depositFee,
      paymentMethod: initialState.paymentMethod,
      comments: initialState.comments,
    },
    validateOnMount: false,
  });

  const errorAttr = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
    props: (state: any) => ({ error: state.errors[0] }),
  };

  const [selectedUser, userAttr] = defineField('memberId', errorAttr);

  const [fullName] = defineField('contactInfo.fullName');
  const [email] = defineField('contactInfo.email');
  const [phone] = defineField('contactInfo.phone');

  const [dateBorrow, dateBorrowAttr] = defineField('dateBorrow', errorAttr);
  const [dateReturn, dateReturnAttr] = defineField('dateReturn', errorAttr);
  const [depositFee, depositFeeAttr] = defineField('depositFee', errorAttr);

  const updateGear = (id: RentalItemId, amount: number | undefined) => {
    setFieldValue('gear', { ...values.gear, [id]: amount });
  };
  const updateTopos = (id: RentalItemId, amount: number | undefined) => {
    setFieldValue('topos', { ...values.topos, [id]: amount });
  };

  const paymentMethod = computed({
    get: () => values.paymentMethod,
    set: (value: Enums<'payment_method'>) => {
      setFieldValue('paymentMethod', value);
    },
  });

  const comments = computed({
    get: () => values.comments,
    set: (value: string | undefined) => {
      setFieldValue('comments', value);
    },
  });

  return {
    selectedUser,
    userAttr,
    contactInfo: {
      fullName,
      email,
      phone,
    },
    selectedGear: computed(() => values.gear ?? {}),
    updateGear,
    selectedTopos: computed(() => values.topos ?? {}),
    updateTopos,
    dateBorrow,
    dateBorrowAttr,
    dateReturn,
    dateReturnAttr,
    depositFee,
    depositFeeAttr,
    paymentMethod,
    comments,
    meta,
    handleSubmit,
    errors,
    validateField,
    values,
    isSubmitting,
  };
};
