import { DashboardWrapper } from './dashboard-wrapper';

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
    <DashboardWrapper notifications={notifications} users={users}>
      {children}
    </DashboardWrapper>
  );
}

