import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { sendMessageService } from '@/services/contact';
import type { ContactRequestDto } from '@e30alex/insuretech-insurance-core-client/types/api/modules/contact/dto/contact-request.dto';

const useContact = () => {
  const {
    mutateAsync: sendMessage,
    error,
    isPending: isLoadingSendMessage,
  } = useMutation<boolean, AxiosError<ApiError>, ContactRequestDto>({
    mutationFn: (body: ContactRequestDto) => sendMessageService(body),
  });

  return {
    sendMessage,
    error,
    isLoadingSendMessage,
  };
};

export default useContact;
