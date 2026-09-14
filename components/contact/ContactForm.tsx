'use client';

import {
  CheckCircleIcon,
  ExclamationTriangleIcon,
  PaperAirplaneIcon,
} from '@heroicons/react/24/outline';
import { Button, Form, Input } from 'antd';
import React, { useState } from 'react';

import useContact from '@/hooks/useContact';
import type { ContactRequestDto } from '@e30alex/insuretech-insurance-core-client/types/api/modules/contact/dto/contact-request.dto';

const ContactForm: React.FC = () => {
  const [success, setSuccess] = useState(false);
  const [sentMessage, setSentMessage] = useState(false);

  const [form] = Form.useForm();

  const { sendMessage, isLoadingSendMessage } = useContact();

  const handleSubmit = async (values: ContactRequestDto) => {
    setSentMessage(false);
    setSuccess(false);

    const response = await sendMessage(values);

    form.resetFields();

    setSentMessage(true);

    setSuccess(!!response);
  };

  return (
    <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg border border-gray-100 p-4 sm:p-6 lg:p-8">
      <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-6 flex items-center">
        <PaperAirplaneIcon className="w-5 h-5 sm:w-6 sm:h-6 mr-2 text-blue-600" />
        Trimite un mesaj
      </h2>

      {sentMessage && success ? (
        <div className="mb-6 bg-green-50 border border-green-200 rounded-xl p-4">
          <div className="flex">
            <CheckCircleIcon className="h-5 w-5 text-green-400 flex-shrink-0" />
            <div className="ml-3">
              <p className="text-sm text-green-700">
                Mesajul a fost trimis cu success! In scurt timp vei fi contactat
                de catre unul dintre nostri operatori.
              </p>
            </div>
          </div>
        </div>
      ) : null}

      {sentMessage && !success ? (
        <div className="mb-6 bg-red-50 border border-red-200 rounded-xl p-4">
          <div className="flex">
            <ExclamationTriangleIcon className="h-5 w-5 text-red-400 flex-shrink-0" />
            <div className="ml-3">
              <p className="text-sm text-red-700">
                Mesajul nu a fost trimis. Te rugam sa reincerci mai tarziu.
              </p>
            </div>
          </div>
        </div>
      ) : null}

      <Form
        onFinish={handleSubmit}
        form={form}
        layout="vertical"
        className="space-y-4 sm:space-y-6"
      >
        <Form.Item
          name="name"
          label="Nume complet"
          rules={[{ required: true, message: 'Introduceti numele complet!' }]}
        >
          <Input placeholder="Introduceți numele complet" size="large" />
        </Form.Item>

        <Form.Item
          name="email"
          label="Email"
          rules={[
            { required: true, message: 'Introduceti email-ul!', type: 'email' },
          ]}
        >
          <Input placeholder="Introduceți email-ul" size="large" />
        </Form.Item>

        <Form.Item
          name="subject"
          label="Subiect"
          rules={[{ required: true, message: 'Introduceti subiectul!' }]}
        >
          <Input placeholder="Introduceți subiectul" size="large" />
        </Form.Item>

        <Form.Item
          name="message"
          label="Mesaj"
          rules={[{ required: true, message: 'Introduceti mesajul!' }]}
        >
          <Input.TextArea placeholder="Introduceți mesajul" size="large" />
        </Form.Item>

        <Button
          type="primary"
          htmlType="submit"
          size="large"
          block
          loading={isLoadingSendMessage}
        >
          Trimite mesaj
        </Button>
      </Form>
    </div>
  );
};

export default ContactForm;
