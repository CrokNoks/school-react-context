import { AdminContextProvider } from "../providers/AdminProvider";

type AdminProps = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  dataProvider: any;
  children: React.ReactNode;
};

export default function Admin({ dataProvider, children }: AdminProps) {
  return <AdminContextProvider dataProvider={dataProvider}>{children}</AdminContextProvider>;
}
