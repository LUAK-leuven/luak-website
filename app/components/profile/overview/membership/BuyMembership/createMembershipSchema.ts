import { bool as yupBool, mixed as yupMixed, object as yupObject } from 'yup';

type MembershipTable = Database['public']['Tables']['Memberships']['Row'];
type KbfUiaaMember = MembershipTable['kbf_uiaa_member'];
type Student = MembershipTable['student'];

export default yupObject({
  kbf_uiaa_member: yupMixed<KbfUiaaMember>()
    .oneOf(['not', 'kbf_luak', 'kbf_other', 'uiaa'])
    .required()
    .label('Member federation (kbf/uiaa)'),
  student: yupMixed<Student>()
    .oneOf(['student_kul', 'phd_kul', 'student_other', 'not_student'])
    .required()
    .label('Student status'),
  sportscard: yupBool().required(),
  houserules: yupBool().oneOf([true]).label('Houserules').required(),
});
