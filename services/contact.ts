import { axiosClient } from '@e30alex/insuretech-insurance-core-client';
import type { ContactRequestDto } from '@e30alex/insuretech-insurance-core-client/types/api/modules/contact/dto/contact-request.dto';

export async function sendMessageService(
  dto: ContactRequestDto,
): Promise<boolean> {
  const response = await axiosClient.post<boolean>('/contact', dto);

  return response.data;
}
