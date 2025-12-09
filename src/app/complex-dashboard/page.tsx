type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function ComplexDashboardPage({ searchParams }: Props) {
  const params = await searchParams;

  return (
    <div>
      <h1 className="text-2xl font-bold">Complex Dashboard</h1>
      <p>Query key: {params.querykey as string}</p>
    </div>
  );
}
