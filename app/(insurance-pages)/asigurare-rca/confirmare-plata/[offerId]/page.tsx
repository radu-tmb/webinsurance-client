import { RcaPaymentConfirmation } from '@e30alex/insuretech-insurance-forms-antd';

export default async function PaymentConfirmation({
  params,
}: {
  params: Promise<{ offerId: string }>;
}) {
  const { offerId } = await params;

  return (
    <>
      <RcaPaymentConfirmation offerId={parseInt(offerId)} />
    </>
  );
}
