const API_URL = "https://jsonplaceholder.typicode.com/users";

// Helper to get consistent mock data based on ID
function getMockUserExtras(id: number) {
  const roles = ["Administrator", "Editor", "Viewer"];
  const statuses = ["Active", "Inactive", "Pending"];

  return {
    role: roles[id % roles.length],
    status: statuses[id % statuses.length],
    lastLogin: new Date(Date.now() - id * 86400000).toISOString(), // Days ago
    avatar: `https://i.pravatar.cc/150?u=${id}`,
  };
}

async function getUsers() {
  const res = await fetch(API_URL);
  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }
  const users = await res.json();
  return users.map((user: any) => ({
    ...user,
    ...getMockUserExtras(user.id),
  }));
}

export async function getUser(id: string) {
  const res = await fetch(`${API_URL}/${id}`);
  if (!res.ok) {
    throw new Error("Failed to fetch user");
  }
  const user = await res.json();
  return {
    ...user,
    ...getMockUserExtras(user.id),
  };
}

export default getUsers;
