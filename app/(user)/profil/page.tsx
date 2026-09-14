'use client';

import {
  BuildingOfficeIcon,
  CheckCircleIcon,
  UserIcon,
} from '@heroicons/react/24/outline';
import { Divider } from 'antd';

import { useMe } from '@e30alex/insuretech-insurance-core-client';
import { CompanyForm, PersonalInfoForm } from '@e30alex/insuretech-insurance-forms-antd';

function ProfilePage() {
  const { user } = useMe();

  return (
    <>
      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {user?.firstName} {user?.lastName}
              </h1>

              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                  <CheckCircleIcon className="w-4 h-4 mr-1" />
                  Cont Activ
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex items-center justify-center space-x-2 px-6 py-3 bg-orange-100 text-red-800 rounded-xl border border-orange-200">
              <CheckCircleIcon className="w-4 h-4" />
              <span className="text-sm font-medium">
                Daca doriti sa modificati date, nu uitati sa Salvati dupa ce ati
                facut modificarile!
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 space-y-8">
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center">
              <UserIcon className="w-6 h-6 mr-3 text-blue-600" />
              Informații Personale
            </h2>
          </div>

          <PersonalInfoForm />
        </div>

        <Divider />

        <div>
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center">
              <BuildingOfficeIcon className="w-6 h-6 mr-3 text-blue-600" />
              Companie
            </h2>

            <div className="flex items-center justify-center space-x-2 px-6 py-2 bg-orange-100 text-red-800 rounded-xl border border-orange-200 mt-4">
              <CheckCircleIcon className="w-4 h-4" />
              <span className="text-sm font-medium">
                Daca ai firma si vrei sa emiti asigurari si pe firma,
                completeaza datele firmei!
              </span>
            </div>
          </div>

          <CompanyForm />
        </div>
      </div>
    </>
  );
}

export default ProfilePage;
