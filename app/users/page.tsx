import { DataTable } from "@/components/data-table";
import { columns } from "./columns";
import getUsers from "@/services/apiUrl.service";
import { Sidebar } from "@/components/layout/sidebar";
import { MdAdd } from "react-icons/md";

export default async function UsersPage() {
  const users = await getUsers();

  return (
    <div className="flex min-h-screen bg-[#101622] text-white font-sans">
      <Sidebar />
      <main className="flex-1 lg:ml-64 flex flex-col h-screen overflow-hidden relative">
        {/* Mobile Header would go here */}

        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto flex flex-col gap-6">
            {/* Breadcrumbs */}
            <div className="flex items-center text-sm text-slate-400">
              <a href="#" className="hover:text-[#135bec] transition-colors">
                Dashboard
              </a>
              <span className="mx-2 text-slate-600">/</span>
              <span className="text-white font-medium">User Management</span>
            </div>

            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold tracking-tight">Users</h1>
                <p className="text-slate-400 mt-1">
                  Manage user access, roles, and permissions.
                </p>
              </div>
              <button className="group flex items-center justify-center gap-2 bg-[#135bec] hover:bg-blue-600 text-white px-5 py-2.5 rounded-lg font-medium transition-all shadow-lg shadow-[#135bec]/20 active:scale-95">
                <MdAdd size={20} />
                <span>Add New User</span>
              </button>
            </div>

            <DataTable columns={columns} data={users || []} searchKey="name" />
          </div>
        </div>
      </main>
    </div>
  );
}
