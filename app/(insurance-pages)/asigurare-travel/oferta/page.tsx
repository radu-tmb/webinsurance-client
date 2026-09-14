import { getOrderService, InsuranceType } from '@e30alex/insuretech-insurance-core-client';
import { OrderNotFound, TravelOrder } from '@e30alex/insuretech-insurance-forms-antd';

export default async function TravelOffer({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;

  const data = await getOrderService(params.id as unknown as number);

  if (!data) {
    return <OrderNotFound type={InsuranceType.Travel} />;
  }

  const { orderId } = data;

  return <TravelOrder orderId={orderId} />;
}
