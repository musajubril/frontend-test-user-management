
import { DataTable } from "@/components/data-table";
import { columns, User } from "./columns";
import getUsers from "@/services/apiUrl.service";


export default async function UsersPage() {
  const users = await getUsers();
  console.log(users)

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-2xl font-bold mb-5">Users</h1>
      <DataTable columns={columns} data={users || []} searchKey="name" />
    </div>
  );
}
