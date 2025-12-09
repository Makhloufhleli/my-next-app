type Props = {
  children: React.ReactNode;
  notifications: React.ReactNode;
  users: React.ReactNode;
};

export default function ComplexLayout({
  children,
  notifications,
  users,
}: Props) {
  return (
    <div className="space-y-4 p-8">
      {children}
      <div className="flex flex-row justify-between gap-4">
        <div className="p-4 border rounded-lg shadow-lg flex-1">
          {notifications}
        </div>
        <div className="p-4 border rounded-lg shadow-lg flex-1">
          {users}
        </div>
      </div>
    </div>
  );
}

