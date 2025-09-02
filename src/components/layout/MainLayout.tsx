import { Outlet } from "react-router-dom";
import { Header } from "./Header";
import { SidebarNav } from "./SidebarNav";
import { Footer } from "./Footer";

export function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <div className="container flex-1 items-start lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-6 xl:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="fixed top-16 z-30 -ml-2 hidden h-[calc(100vh-4rem)] w-full shrink-0 overflow-y-auto border-r lg:sticky lg:block">
          <div className="py-6 pr-6 lg:py-8">
            <SidebarNav />
          </div>
        </aside>
        <main className="flex w-full flex-1 flex-col overflow-hidden py-6 lg:py-8">
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
}