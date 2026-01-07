"use client";

import { ColumnDef } from "@tanstack/react-table";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { MdEdit, MdDelete } from "react-icons/md";
import { Checkbox } from "@/components/ui/checkbox";
import { getInitials } from "@/lib/utils";

export type User = {
  id: string;
  name: string;
  email: string;
  address: {
    city: string;
    street: string;
    suite: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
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
          <Avatar className="size-8 bg-[#1f2937] border border-[#374151]">
            <AvatarFallback className="text-xs text-white bg-transparent">
              {getInitials(user.name)}
            </AvatarFallback>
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
];
