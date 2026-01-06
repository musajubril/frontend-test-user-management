import { NextResponse } from "next/server";

const users = [
  {
    id: "1",
    name: "Alice Johnson",
    email: "alice@example.com",
    role: "Admin",
    status: "active",
  },
  {
    id: "2",
    name: "Bob Smith",
    email: "bob@example.com",
    role: "User",
    status: "active",
  },
  {
    id: "3",
    name: "Charlie Brown",
    email: "charlie@example.com",
    role: "User",
    status: "inactive",
  },
  {
    id: "4",
    name: "Diana Prince",
    email: "diana@example.com",
    role: "Admin",
    status: "active",
  },
  {
    id: "5",
    name: "Evan Wright",
    email: "evan@example.com",
    role: "User",
    status: "active",
  },
  {
    id: "6",
    name: "Fiona Gallagher",
    email: "fiona@example.com",
    role: "User",
    status: "inactive",
  },
  {
    id: "7",
    name: "George Michael",
    email: "george@example.com",
    role: "Editor",
    status: "active",
  },
  {
    id: "8",
    name: "Hannah Montana",
    email: "hannah@example.com",
    role: "User",
    status: "active",
  },
  {
    id: "9",
    name: "Ian Somerhalder",
    email: "ian@example.com",
    role: "User",
    status: "active",
  },
  {
    id: "10",
    name: "Julia Roberts",
    email: "julia@example.com",
    role: "Admin",
    status: "inactive",
  },
  {
    id: "11",
    name: "Kevin Hart",
    email: "kevin@example.com",
    role: "User",
    status: "active",
  },
  {
    id: "12",
    name: "Liam Neeson",
    email: "liam@example.com",
    role: "Editor",
    status: "active",
  },
];

export async function GET() {
  // Simulate delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  return NextResponse.json(users);
}
