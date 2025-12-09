import { cookies } from 'next/headers';

type Props = {
  notifications: React.ReactNode;
  users: React.ReactNode;
  children: React.ReactNode;
  searchParams: Record<string, string | string[] | undefined>;
};

export async function DashboardWrapper({ notifications, users, children, searchParams }: Props) {
  const cookieStore = await cookies();
  
  // Access query parameters
  const view = searchParams.view as string;
  const showNotifications = searchParams.showNotifications === 'true';
  const showUsers = searchParams.showUsers === 'true';
  
  console.log('🚀 ~ DashboardWrapper ~ view:', view);
  console.log('🚀 ~ DashboardWrapper ~ showNotifications:', showNotifications);
  console.log('🚀 ~ DashboardWrapper ~ showUsers:', showUsers);
  console.log('🚀 ~ DashboardWrapper ~ cookies:', cookieStore.getAll());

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
