import {
  getOrderService,
  InsuranceType,
} from '@e30alex/insuretech-insurance-core-client';
import {
  OrderNotFound,
  RoadAssistanceOrder,
} from '@e30alex/insuretech-insurance-forms-antd';

export default async function RoadAssistanceOffer({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;

  const data = await getOrderService(params.id as unknown as number);

  if (!data) {
    return <OrderNotFound type={InsuranceType.RoadAssistance} />;
  }

  const { orderId } = data;

  return <RoadAssistanceOrder orderId={orderId} />;
}
