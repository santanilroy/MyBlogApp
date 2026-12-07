import Sidebar from "@/Components/AdminComponents/Sidebar";
import { CgProfile } from "react-icons/cg";
import { ToastContainer } from "react-toastify";

export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 md:flex-row">
      <ToastContainer theme="dark" />
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 items-center justify-between border-b border-slate-200 bg-white px-5 sm:px-8">
          <h1 className="text-sm font-semibold text-slate-800">Admin panel</h1>
          <CgProfile size={22} className="text-slate-500" aria-label="Profile" />
        </header>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
