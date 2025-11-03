"use client";
import SectionHeaders from "@/components/layout/SectionHeaders";
import Popup from "@/components/menu/Popup";
import UserTabs from "@/components/layout/UserTabs";
import { useProfile } from "@/components/UseProfile";
import { dbTimeForHuman } from "@/libs/datetime";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function OrdersPage({
  userEmail,
  isAdmin,
  isCourier,
  isRestaurant,
  state,
}) {
  const [popup, setPopup] = useState(false);
  const [orders, setOrders] = useState([]);
  const [star, setStar] = useState(0);
  const [comment, setComment] = useState("");
  const [loadingOrders, setLoadingOrders] = useState(true);
  const { loading, data: profile   } = useProfile();

  useEffect(() => {
    fetchOrders();
  }, []);

  function fetchOrders() {
    setLoadingOrders(true);
    fetch("/api/orders").then((res) => {
      res.json().then((orders) => {
        setOrders(orders.reverse());
        setLoadingOrders(false);
      });
    });
  }

  function changeState(order) {
    fetch(`http://localhost:8080/orders/${order._id}`, {
      method: "PUT",
      headers: { 
        "Content-Type": "application/json" 
      },
      body: JSON.stringify({ state: order.state === "Preparing" ? "On the Way" : "Delivered" }),
    }).then((res) => {
      if (res.ok) {
        fetchOrders();
      }
    });
  }

  return (
    <div className="mt-8">
      {loadingOrders && <div>Loading orders...</div>}
      {orders?.length > 0 &&
        (state ? orders.filter((order) => order.state === state) : orders).map(
          (order) => (
            <div
              key={order._id}
              className="bg-gray-100 mb-2 p-4 rounded-lg flex flex-col md:flex-row justify-center items-center gap-6"
            >
              <div className="flex flex-col items-start gap-2 w-full p-4 mb-2 bg-gray-100 rounded-lg">
                <div>
                  <div
                    className={
                      order.state === "Delivered"
                        ? "text-green-500 font-bold"
                        : order.state === "Preparing"
                        ? "text-blue-500 font-bold"
                        : order.state === "On the Way"
                        ? "text-yellow-500 font-bold"
                        : "text-red-400 font-bold"
                    }
                  >
                    {order.state}
                  </div>
                </div>
                <div className="grow">
                  <div className="flex gap-3 items-center mb-1">
                    <div className="grow">{order.userEmail}</div>
                    <div className="text-gray-500 text-sm">
                      {dbTimeForHuman(order.createdAt)}
                    </div>
                  </div>
                  <div className="text-gray-500 text-xs">
                    {order.cartProducts.map((p) => p.name).join(", ")}
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-2 items-center whitespace-nowrap">
                <Link
                  href={`/orders/${order._id}`}
                  className="button hover:bg-green-600 hover:text-white"
                >
                  Show order
                </Link>
                {profile && profile.role !== "Admin" &&
                  profile.role !== "Carrier" &&
                  profile.role !== "Restaurant" && (
                    <button
                      onClick={() => setPopup(!popup)}
                      className="button hover:bg-green-600 hover:text-white"
                    >
                      Rate order
                    </button>
                  )}
                {profile && profile.role === "Carrier" && order.state !== "Delivered" && (
                  <button className="button hover:bg-green-600 hover:text-white" onClick={(ev) => changeState(order)}>
                    {order.state === "Preparing"
                      ? "Accept Order"
                      : order.state === "On the Way"
                      ? "Confirm Delivery"
                      : ""}
                  </button>
                )}
              </div>
            </div>
          )
        )}
    </div>
  );
}
