import { McpServer } from "@modelcontextprotocol/sdk/server/mcp";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio";
import z from "zod";
import { formatUser, getAllUsers, getUserById } from "./dummy-data.js";

const server = new McpServer({
  name: "users",
  version: "1.0",
});

server.registerTool(
  "get-user-by-id",
  {
    title: "Get a specific user from id",
    description: "Gets a specific user from an id given, and returns it. Use it when you need to find a specific user",
    inputSchema: z.object({
      userId: z.string().describe("The user id."),
    }),
  },
  async ({ userId }) => {
    const user = getUserById(userId);

    if (!user)
      return {
        content: [
          {
            type: "text",
            text: "No order found with given id",
          },
        ],
      };

    return {
      content: [
        {
          type: "text",
          text: formatUser(user),
        },
      ],
    };
  },
);

server.registerTool(
  "get-all",
  {
    title: "Get all users",
    description: "Returns all users in db. Use when all users are needed",
  },
  async () => {
    return {
      content: [
        {
          type: "text",
          text: getAllUsers().map(formatUser).join("\n"),
        },
      ],
    };
  },
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.log("server running...");
}

main();
