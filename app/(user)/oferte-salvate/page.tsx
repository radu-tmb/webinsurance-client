'use client';

import {
  PolicyType,
  useSavedOffers,
} from '@e30alex/insuretech-insurance-core-client';
import { PoliciesTypeFilters } from '@e30alex/insuretech-insurance-forms-antd';
import { Button } from 'antd';
import Image from 'next/image';
import { useMemo, useState } from 'react';

function SavedOffersPage() {
  const [selectedPolicyType, setSelectedPolicyType] = useState<PolicyType>(
    PolicyType.ALL,
  );

  const {
    savedOffers,
    isLoadingSavedOffers,
    deleteSavedOffer,
    isLoadingUpdateSavedOffer,
  } = useSavedOffers();

  const filtered = useMemo(() => {
    const list = Array.isArray(savedOffers) ? savedOffers : [];
    return list.filter(item => {
      return (
        selectedPolicyType === PolicyType.ALL ||
        item.offer.order.orderType === selectedPolicyType
      );
    });
  }, [savedOffers, selectedPolicyType]);

  const getOrderLink = (orderType: PolicyType, orderId: string) => {
    switch (orderType) {
      case PolicyType.RCA:
        return `/asigurare-rca/oferta?id=${orderId}`;
      case PolicyType.Travel:
        return `/asigurare-travel/oferta?id=${orderId}`;
      case PolicyType.PAD:
        return `/asigurare-pad/oferta?id=${orderId}`;
      case PolicyType.House:
        return `/asigurare-facultativa-locuinta/oferta?id=${orderId}`;
      case PolicyType.Casco:
        return `/asigurare-casco/oferta?id=${orderId}`;
      case PolicyType.Malpraxis:
        return `/asigurare-malpraxis/oferta?id=${orderId}`;
      case PolicyType.RoadAssistance:
        return `/asigurare-asistenta-rutiera/oferta?id=${orderId}`;
      default:
        return '#';
    }
  };

  return (
    <div className="min-h-screen bg-neutral pt-8 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
            Oferte salvate
          </h1>
          <p className="mt-2 text-gray-600 text-sm sm:text-base">
            Revizuiește ofertele favorite și continuă achiziția când dorești.
          </p>
        </div>

        <PoliciesTypeFilters
          selected={selectedPolicyType}
          onSelect={setSelectedPolicyType}
        />

        {isLoadingSavedOffers ? (
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center text-gray-500">
            Se încarcă ofertele salvate...
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <p className="text-gray-600">Nu ai încă oferte salvate.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
            {filtered.map(({ id, offer }) => {
              return (
                <div
                  key={String(id)}
                  className="relative bg-white rounded-xl sm:rounded-2xl shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300 overflow-hidden"
                >
                  <div className="p-4 sm:p-6">
                    <div className="flex items-start gap-4 mb-4">
                      {offer.order.orderType === PolicyType.PAD ? (
                        <Image
                          src="/images/paid.png"
                          alt="PADROM"
                          width={160}
                          height={60}
                          className="h-10 w-auto max-w-[160px] object-contain"
                        />
                      ) : offer?.vendorLogo ? (
                        <Image
                          src={offer.vendorLogo}
                          alt={offer.vendorCommercialName || 'Asigurator'}
                          width={56}
                          height={56}
                          className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl object-contain bg-gray-50 p-2"
                          unoptimized
                        />
                      ) : (
                        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gray-100" />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3 className="text-lg sm:text-xl font-bold text-gray-900 leading-tight break-words">
                              {offer?.productName || 'Ofertă'}
                            </h3>
                            <p className="text-sm text-gray-600 mt-1">
                              {offer.order.orderType === PolicyType.PAD
                                ? 'PAD'
                                : offer?.vendorCommercialName ||
                                  offer?.vendorName ||
                                  'Asigurator'}
                            </p>
                          </div>
                          {offer?.policyPremium ? (
                            <div className="text-right">
                              <div className="text-base sm:text-lg font-extrabold text-blue-600">
                                {offer.policyPremium} {offer.currency || 'RON'}
                              </div>
                              {offer?.periodMonths ? (
                                <div className="text-xs text-gray-500">
                                  {offer.periodMonths} luni
                                </div>
                              ) : null}
                            </div>
                          ) : null}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-700">
                      {offer?.offerNumber ? (
                        <div className="flex justify-between items-center py-2 border-b border-gray-100">
                          <span className="text-gray-500">Nr. ofertă</span>
                          <span className="font-mono font-semibold">
                            {offer.offerId}
                          </span>
                        </div>
                      ) : null}
                      {offer?.expiryDate ? (
                        <div className="flex justify-between items-center py-2 border-b border-gray-100">
                          <span className="text-gray-500">Valabilă până</span>
                          <span className="font-semibold">
                            {new Date(offer.expiryDate).toLocaleDateString(
                              'ro-RO',
                            )}
                          </span>
                        </div>
                      ) : null}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 pt-4 mt-2 border-t border-gray-200">
                      <Button
                        type="primary"
                        danger
                        loading={isLoadingUpdateSavedOffer}
                        onClick={() => deleteSavedOffer(offer.offerId)}
                        size="large"
                        block
                      >
                        Sterge oferta
                      </Button>

                      {offer?.paymentLink ? (
                        <Button
                          type="primary"
                          href={offer.paymentLink}
                          target="_blank"
                          size="large"
                          block
                        >
                          Continuă achiziția
                        </Button>
                      ) : null}

                      <Button
                        loading={isLoadingUpdateSavedOffer}
                        href={getOrderLink(
                          offer.order.orderType,
                          offer.order.orderId,
                        )}
                        target="_blank"
                        size="large"
                        block
                      >
                        Vezi oferta
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default SavedOffersPage;
