'use client';


import {
  NotificationCards,
  NotificationsHeader,
  NotificationsInstructions,
} from '@e30alex/insuretech-insurance-forms-antd';

function NotificationsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-10">
      <NotificationsHeader />

      <NotificationsInstructions />

      <NotificationCards />
    </div>
  );
}

export default NotificationsPage;
