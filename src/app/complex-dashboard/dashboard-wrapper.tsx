'use client';

import { useSearchParams } from 'next/navigation';

type Props = {
  notifications: React.ReactNode;
  users: React.ReactNode;
  children: React.ReactNode;
};

export function DashboardWrapper({ notifications, users, children }: Props) {
  const searchParams = useSearchParams();
  
  // Get query parameters
  const view = searchParams.get('view');
  const showNotifications = searchParams.get('showNotifications') === 'true';
  const showUsers = searchParams.get('showUsers') === 'true';
  
  console.log('🚀 ~ DashboardWrapper ~ view:', view);
  console.log('🚀 ~ DashboardWrapper ~ showNotifications:', showNotifications);
  console.log('🚀 ~ DashboardWrapper ~ showUsers:', showUsers);

  return (
    <div className="space-y-4 p-8">
      {children}
      
      <div className="flex flex-row justify-between gap-4">
        {/* Conditionally render based on searchParams */}
        {(!view || view === 'notifications' || showNotifications) && (
          <div className="p-4 border rounded-lg shadow-lg flex-1">
            {notifications}
          </div>
        )}
        
        {(!view || view === 'users' || showUsers) && (
          <div className="p-4 border rounded-lg shadow-lg flex-1">
            {users}
          </div>
        )}
      </div>
    </div>
  );
}
