import { DataTable } from "@/components/data-table";
import { columns } from "./columns";
import getUsers from "@/services/apiUrl.service";
import { MdAdd } from "react-icons/md";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "User Management",
  description: "View and manage system users.",
};

export default async function UsersPage() {
  const users = await getUsers();

  return (
    <div className="max-w-7xl mx-auto flex flex-col gap-6">
      <div className="flex items-center text-sm text-slate-400">
        <a href="#" className="hover:text-[#135bec] transition-colors">
          Dashboard
        </a>
        <span className="mx-2 text-slate-600">/</span>
        <span className="text-white font-medium">User Management</span>
      </div>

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
  );
}
