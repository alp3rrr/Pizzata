import {
  authOptions,
  isAdmin,
  isCourier,
  isRestaurant,
} from "@/app/api/auth/[...nextauth]/route";
import { getServerSession } from "next-auth";

export async function GET(req) {
  const session = await getServerSession(authOptions);
  const userEmail = session?.user?.email;

  if (!session) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
  }

  const admin = session.user.role === "Admin";
  const courier = session.user.role === "Carrier";
  const restaurant = session.user.role === "Restaurant";

  const url = new URL(req.url);
  const _id = url.searchParams.get("_id");

  const response = await fetch("http://localhost:8080/orders");
  const orders = await response.json();

  if (_id) {
    const order = orders.find((order) => order._id.toString() === _id);
    if (order) {
      return new Response(JSON.stringify(order), { status: 200 });
    } else {
      return new Response(JSON.stringify({ error: "Order not found" }), { status: 404 });
    }
  }

  if (admin || courier || restaurant) {
    return new Response(JSON.stringify(orders), { status: 200 });
  }

  if (userEmail) {
    const userOrders = orders.filter((order) => order.userEmail === userEmail);
    return new Response(JSON.stringify(userOrders), { status: 200 });
  }

  return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
}

export async function POST(req) {

  
}
