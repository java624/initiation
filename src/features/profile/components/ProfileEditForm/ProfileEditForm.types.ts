import { StudentProfileDetails, UpdateProfileInput } from '../../types';

export interface ProfileEditFormProps {
  profile: StudentProfileDetails;
  onSubmit: (input: UpdateProfileInput) => Promise<boolean>;
  isUpdating: boolean;
}
