import {
  InsuranceType,
  getOrderService,
} from '@e30alex/insuretech-insurance-core-client';
import {
  CascoOrder,
  OrderNotFound,
} from '@e30alex/insuretech-insurance-forms-antd';

export default async function CascoOffer({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;

  const data = await getOrderService(params.id as unknown as number);

  if (!data) {
    return <OrderNotFound type={InsuranceType.Casco} />;
  }

  const { orderId } = data;

  return <CascoOrder orderId={orderId} />;
}
