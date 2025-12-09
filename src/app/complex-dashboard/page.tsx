import { cookies } from 'next/headers';

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function ComplexDashboardPage({ searchParams }: Props) {
  // Access searchParams and cookies here
  const cookieStore = await cookies();
  const params = await searchParams;

  console.log("🚀 ~ ComplexDashboardPage ~ params:", params);
  console.log("🚀 ~ ComplexDashboardPage ~ cookies:", cookieStore.getAll());

  return (
    <div>
      <h1 className="text-2xl font-bold">Complex Dashboard</h1>
      <p>Query key: {params.querykey as string}</p>
    </div>
  );
}
