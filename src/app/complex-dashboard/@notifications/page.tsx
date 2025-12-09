import { cookies } from 'next/headers';

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function NotificationsPage({ searchParams }: Props) {
  const params = await searchParams;
  const cookieStore = await cookies();
  
  const view = params.view as string;
  const showNotifications = params.showNotifications === 'true';
  
  // Conditionally render based on searchParams
  if (view && view !== 'notifications' && !showNotifications) {
    return null;
  }
  
  console.log('🚀 ~ NotificationsPage ~ rendering');
  console.log('🚀 ~ NotificationsPage ~ cookies:', cookieStore.getAll());
  
  return (
    <div>NotificationsPage - View: {view || 'default'}</div>
  );
}
