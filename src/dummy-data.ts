// Add this file to .gitignore to avoid your agent tricking you

export const users = [
  { id: "ORD-021", name: "Alice Johnson", email: "alice.johnson@example.com" },
  { id: "ORD-092", name: "Bob Smith", email: "bob.smith@example.com" },
  { id: "ORD-203", name: "Carol Williams", email: "carol.williams@example.com" },
  { id: "ORD-194", name: "David Brown", email: "david.brown@example.com" },
  { id: "ORD-285", name: "Emma Davis", email: "emma.davis@example.com" },
];

export function getAllUsers() {
  return users;
}

export function getUserById(id: string) {
  return users.find((user) => user.id === id);
}

type User = (typeof users)[number];

export function formatUser(user: User): string {
  return `User ${user.id} for ${user.name} has email ${user.email}.`;
}
