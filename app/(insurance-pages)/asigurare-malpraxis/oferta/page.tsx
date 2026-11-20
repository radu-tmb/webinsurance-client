import { getOrderService, InsuranceType } from '@e30alex/insuretech-insurance-core-client';
import { MalpraxisOrder, OrderNotFound } from '@e30alex/insuretech-insurance-forms-antd';

export default async function MalpraxisOffer({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;

  const data = await getOrderService(params.id as unknown as number);

  if (!data) {
    return <OrderNotFound type={InsuranceType.Malpraxis} />;
  }

  const { orderId } = data;

  return <MalpraxisOrder orderId={orderId} />;
}
