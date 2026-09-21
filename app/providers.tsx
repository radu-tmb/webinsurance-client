'use client';

import '@/lib/insurance';

import { AntdRegistry } from '@ant-design/nextjs-registry';
import { AuthProvider, store } from '@e30alex/insuretech-insurance-core-client';
import { BrandProvider } from '@e30alex/insuretech-insurance-forms-antd';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { ConfigProvider } from 'antd';
import React from 'react';
import { Provider } from 'react-redux';

import { brand } from '@/brand';

const queryClient = new QueryClient();

interface ProvidersProps {
  children: React.ReactNode;
}

const Providers: React.FC<ProvidersProps> = ({ children }) => {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Provider store={store}>
          <AntdRegistry>
            <ConfigProvider
              theme={{
                token: {
                  colorPrimary: '#1b365d',
                  colorInfo: '#2b548a',
                  colorLink: '#2c6b9e',
                  colorText: '#1e293b',
                  colorTextHeading: '#1e293b',
                  colorBgLayout: '#f8f9fa',
                  colorWarning: '#c5a059',
                },
              }}
              input={{
                variant: process.env.ANTD_INPUT_STYLE as AntdInputStyle,
              }}
              select={{
                variant: process.env.ANTD_INPUT_STYLE as AntdInputStyle,
              }}
              cascader={{
                variant: process.env.ANTD_INPUT_STYLE as AntdInputStyle,
              }}
              datePicker={{
                variant: process.env.ANTD_INPUT_STYLE as AntdInputStyle,
              }}
              rangePicker={{
                variant: process.env.ANTD_INPUT_STYLE as AntdInputStyle,
              }}
              timePicker={{
                variant: process.env.ANTD_INPUT_STYLE as AntdInputStyle,
              }}
              treeSelect={{
                variant: process.env.ANTD_INPUT_STYLE as AntdInputStyle,
              }}
              inputNumber={{
                variant: process.env.ANTD_INPUT_STYLE as AntdInputStyle,
              }}
              mentions={{
                variant: process.env.ANTD_INPUT_STYLE as AntdInputStyle,
              }}
            >
              <BrandProvider value={brand}>{children}</BrandProvider>
            </ConfigProvider>
          </AntdRegistry>
        </Provider>
      </AuthProvider>

      <ReactQueryDevtools initialIsOpen={false} position="right" />
    </QueryClientProvider>
  );
};

export default Providers;
