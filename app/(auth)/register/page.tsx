import { ShieldCheckIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

import { RegisterForm } from '@e30alex/insuretech-insurance-forms-antd';

function RegisterPage() {
  return (
    <div className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-20 flex items-center justify-center relative">
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 relative overflow-hidden">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <ShieldCheckIcon className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Creare cont
            </h1>
            <p className="text-gray-600">
              Completează datele pentru crearea contului
            </p>
          </div>

          <RegisterForm />

          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="text-center">
              <p className="text-sm text-gray-600">
                Ai deja cont?{' '}
                <Link
                  href="/login"
                  className="font-medium text-blue-600 hover:text-blue-700 transition-colors duration-200"
                >
                  Conectează-te
                </Link>
              </p>
            </div>
          </div>

          <div className="mt-6 text-center">
            <div className="flex items-center justify-center space-x-2 text-xs text-gray-500">
              <ShieldCheckIcon className="w-4 h-4" />
              <span>Datele tale sunt protejate cu criptare SSL</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;
