"use client";

import { ColumnDef } from "@tanstack/react-table";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { MdEdit, MdDelete } from "react-icons/md";
import { Checkbox } from "@/components/ui/checkbox";

export type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  lastLogin: string;
  avatar: string;
};

export const columns: ColumnDef<User>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => {
      const user = row.original;
      return (
        <a href={`/users/${user.id}`} className="flex items-center gap-3 group">
          <Avatar className="size-8">
            <AvatarImage src={user.avatar} alt={user.name} />
            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <span className="font-medium text-white group-hover:text-[#135bec] transition-colors">
            {user.name}
          </span>
        </a>
      );
    },
  },
  {
    accessorKey: "email",
    header: "Email",
    cell: ({ row }) => (
      <div className="text-slate-400">{row.getValue("email")}</div>
    ),
  },
  {
    accessorKey: "address.city",
    header: "City",
    cell: ({ row }) => (
      <div className="text-slate-400">
        {(row.original as any).address?.city}
      </div>
    ),
  },
  {
    accessorKey: "role",
    header: "Role",
    enableHiding: true, // Allow hiding
    filterFn: "equals", // Exact match for select filter
    cell: ({ row }) => {
      // We render it but it will be hidden by default via initialState or CSS if we choose,
      // BUT user said "only want to display".
      // Best approach: DO NOT RENDER content or return null?
      // Tanstack table: if it's in `columns`, it renders.
      // I will use `initialState` in DataTable to hide these columns.
      return null;
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    enableHiding: true,
    filterFn: "equals",
    cell: () => null,
  },
];
