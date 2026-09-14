import {
  CheckCircleIcon,
  EnvelopeIcon,
  ShieldCheckIcon,
} from '@heroicons/react/24/outline';

import { ResetForm } from '@e30alex/insuretech-insurance-forms-antd';

export default function ResetPasswordPage() {
  return (
    <div className="lg:min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 pt-16 pb-16 flex items-center justify-center relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Login Container */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Welcome Content */}
          <div className="hidden lg:block">
            <div className="max-w-lg">
              <div className="mb-8">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-3xl flex items-center justify-center mb-6">
                  <ShieldCheckIcon className="w-10 h-10 text-white" />
                </div>
                <h1 className="text-4xl font-bold text-gray-900 mb-4">
                  Resetează parola cu ușurință
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Introdu adresa de email asociată contului tău și îți vom
                  trimite un link de resetare.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                    <EnvelopeIcon className="w-5 h-5 text-blue-600" />
                  </div>
                  <p className="text-gray-700">
                    Primești un link de resetare pe email
                  </p>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                    <CheckCircleIcon className="w-5 h-5 text-green-600" />
                  </div>
                  <p className="text-gray-700">Proces sigur și rapid</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Login Form */}
          <div className="flex justify-center">
            <div className="w-full max-w-md">
              {/* Login Card */}
              <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 p-8 lg:p-10 relative overflow-hidden">
                <ResetForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
