'use client';

import dayjs from 'dayjs';
import { useMemo, useState } from 'react';

import { PolicyType, usePolicies } from '@e30alex/insuretech-insurance-core-client';
import type { PolicyDetails } from '@e30alex/insuretech-insurance-core-client/types/api/modules/offer/dto/paid-offer-details.dto';
import {
  PoliciesEmpty,
  PoliciesHeader,
  PoliciesLoading,
  PoliciesStats,
  PoliciesTypeFilters,
  PolicyCard,
} from '@e30alex/insuretech-insurance-forms-antd';
import { EnrichedPolicy } from '@e30alex/insuretech-insurance-forms-antd/components/user/policies/types';
import { calculateRemainingTime } from '@e30alex/insuretech-insurance-forms-antd/components/user/policies/utils';

function MyPoliciesPage() {
  const [activeTab, setActiveTab] = useState<'active' | 'expired'>('active');
  const [selectedPolicyType, setSelectedPolicyType] = useState<PolicyType>(
    PolicyType.ALL,
  );

  const { policies, isLoadingPolicies } = usePolicies();

  const enriched: EnrichedPolicy[] = useMemo(() => {
    const list: PolicyDetails[] = Array.isArray(policies)
      ? (policies as PolicyDetails[])
      : [];
    return list.map((policy: PolicyDetails) => {
      const endTime = new Date(policy.policyEndDate || '').getTime();
      const status: 'active' | 'expired' =
        Number.isFinite(endTime) && endTime > Date.now() ? 'active' : 'expired';

      return {
        id:
          policy.policyId ??
          (policy as unknown as { id?: number })?.id ??
          Math.random(),
        type: policy.orderType,
        title: policy.productName || 'Poliță',
        status,
        startDate: policy.policyStartDate,
        endDate: policy.policyEndDate,
        insuranceCompany: policy.vendorCommercialName || 'N/A',
        policyNumber: policy.policyId,
        premium: policy.policyPremium,
        currency: policy.currency,
        licensePlate: policy.plateNo,
        make: policy.make,
        model: policy.model,
        vin: policy.vin,
        vendorLogo: (policy as unknown as { vendorLogo?: string })?.vendorLogo,
        remainingTime: calculateRemainingTime(policy.policyEndDate),
        canRenew: status === 'active',
        downloadUrl: policy.downloadUrl,
      } as const;
    });
  }, [policies]);

  const filteredPolicies = useMemo(() => {
    return enriched.filter(policy => {
      const statusMatch =
        activeTab === 'active'
          ? policy.status === 'active'
          : policy.status === 'expired';

      const typeMatch =
        selectedPolicyType === PolicyType.ALL ||
        policy.type === selectedPolicyType;

      return statusMatch && typeMatch;
    });
  }, [enriched, activeTab, selectedPolicyType]);

  const activePolicies = useMemo(
    () => enriched.filter(p => p.status === 'active').length,
    [enriched],
  );
  const expiredPolicies = useMemo(
    () => enriched.filter(p => p.status === 'expired').length,
    [enriched],
  );

  if (isLoadingPolicies) {
    return <PoliciesLoading />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 pt-8 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PoliciesHeader
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          activeCount={activePolicies}
          expiredCount={expiredPolicies}
        />

        <PoliciesTypeFilters
          selected={selectedPolicyType}
          onSelect={setSelectedPolicyType}
        />

        <PoliciesStats
          total={enriched.length}
          active={activePolicies}
          expired={expiredPolicies}
          expiringSoon={
            enriched.filter(
              p =>
                p.status === 'active' &&
                p.endDate &&
                dayjs(p.endDate).diff(dayjs(), 'day') >= 0 &&
                dayjs(p.endDate).diff(dayjs(), 'day') <= 30,
            ).length
          }
        />

        {filteredPolicies.length === 0 ? (
          <PoliciesEmpty activeTab={activeTab} />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
            {filteredPolicies.map(policy => (
              <PolicyCard key={String(policy.id)} policy={policy} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyPoliciesPage;
