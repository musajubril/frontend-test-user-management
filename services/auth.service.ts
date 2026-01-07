export const HARDCODED_USER = {
  email: "admin@example.com",
  password: "password123",
  name: "Admin User",
};

export async function loginWithHardcodedUser(email: string, password: string) {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  if (email === HARDCODED_USER.email && password === HARDCODED_USER.password) {
    return {
      token: "mock-jwt-token-hardcoded",
      user: {
        email: HARDCODED_USER.email,
        name: HARDCODED_USER.name,
      },
    };
  }
  throw new Error("Invalid credentials");
}

export async function loginWithMockApi(email: string, password: string) {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Accept any email ending in @example.com with password 'password'
  if (email.endsWith("@example.com") && password === "password") {
    return {
      token: "mock-jwt-token-api-" + Date.now(),
      user: {
        email,
        name: email.split("@")[0],
      },
    };
  }
  throw new Error("Invalid credentials (API)");
}
