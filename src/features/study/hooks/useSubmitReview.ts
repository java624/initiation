import { useMutation } from '@tanstack/react-query';

import { submitReview } from '../services/reviews.api';

export const useSubmitReview = () => useMutation({ mutationFn: submitReview });
