const API_URL = "https://jsonplaceholder.typicode.com/users";

function getAvatar(id: number) {
  return {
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
    ...getAvatar(user.id),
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
    ...getAvatar(user.id),
  };
}

export default getUsers;
