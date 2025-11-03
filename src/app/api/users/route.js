import { isAdmin } from "@/app/api/auth/[...nextauth]/route";


export async function GET() {
  if (await isAdmin()) {
    return Response.json(users);
  } else {
    return Response.json([]);
  }
}
