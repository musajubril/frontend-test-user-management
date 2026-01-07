"use client";

import { useEffect, useState } from "react";
import { DataTable } from "@/components/data-table";
import { columns, User } from "@/app/users/columns";

interface UserListContainerProps {
  initialUsers: User[];
}

export default function UserListContainer({
  initialUsers,
}: UserListContainerProps) {
  const [users, setUsers] = useState<User[]>(initialUsers);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        if (parsed.name && parsed.email) {
          // Create a mock user object that matches the User type
          const localUser: User = {
            id: "local-user-" + Date.now(), // unique ID
            name: parsed.name,
            email: parsed.email,
            avatar: `https://i.pravatar.cc/150?u=${parsed.email}`,
            address: {
              city: "Local Device",
              street: "Local Storage St",
              suite: "Browser",
              zipcode: "00000",
              geo: {
                lat: "0",
                lng: "0",
              },
            },
          };

          // Prepend local user to the list
          setUsers((prev) => [localUser, ...prev]);
        }
      } catch (e) {
        console.error("Failed to parse user for table");
      }
    }
  }, []);

  return <DataTable columns={columns} data={users} searchKey="name" />;
}
