import { cookies } from 'next/headers';

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function UsersPage({ searchParams }: Props) {
  const params = await searchParams;
  const cookieStore = await cookies();
  
  const view = params.view as string;
  const showUsers = params.showUsers === 'true';
  
  // Conditionally render based on searchParams
  if (view && view !== 'users' && !showUsers) {
    return null;
  }
  
  console.log('🚀 ~ UsersPage ~ rendering');
  console.log('🚀 ~ UsersPage ~ cookies:', cookieStore.getAll());
  
  return (
    <div>UsersPage - View: {view || 'default'}</div>
  );
}
