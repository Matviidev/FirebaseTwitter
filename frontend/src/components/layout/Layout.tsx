import PageTitle from "../PageTitle";
import SidebarMenu from "../SidebarMenu";

interface LayoutProps {
  children: React.ReactNode;
}

function Layout({ children }: LayoutProps) {
  return (
    <div className="flex flex-col w-screen h-screen overflow-hidden bg-base-100">
      <SidebarMenu />

      <main className="flex-1 flex justify-center p-4 md:p-6 overflow-hidden">
        <div className="max-w-6xl w-full h-full bg-base-100 rounded-4xl shadow-2xl border border-base-300 overflow-hidden flex flex-col">
          <div className="p-6 pb-0 shrink-0">
            <PageTitle />
          </div>
          <div className="flex-1 overflow-y-auto p-6 pt-0 custom-scrollbar">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}

export default Layout;
