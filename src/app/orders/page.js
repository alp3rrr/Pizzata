"use client";

import SectionHeaders from "@/components/layout/SectionHeaders";
import Popup from "@/components/menu/Popup";
import UserTabs from "@/components/layout/UserTabs";
import { useEffect, useState } from "react";
import OrdersList from "@/components/menu/OrdersList";

export default function OrdersPage() {
  const [popup, setPopup] = useState(false);
  const [orders, setOrders] = useState([]);
  const [star, setStar] = useState(0);
  const [comment, setComment] = useState("");
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [profile, setProfile] = useState({ userEmail: "", isAdmin: false, isCourier: false, isRestaurant: false });
  const [loadingProfile, setLoadingProfile] = useState(true);

  useEffect(() => {
    fetchProfileAndOrders();
  }, []);

  async function fetchProfileAndOrders() {
    setLoadingProfile(true);

    const response = await fetch("/api/profile");
    if (!response.ok) {
      // Handle unauthorized access
      setLoadingProfile(false);
      setLoadingOrders(false);
      return;
    }

    const profileData = await response.json();
    console.log(profileData);
    setProfile({
      userEmail: profileData.email,
      isAdmin: profileData.role === "Admin",
      isCourier: profileData.role === "Courier",
      isRestaurant: profileData.role === "Restaurant",
    });
    setLoadingProfile(false);

    fetchOrders(profileData.email, profileData.role === "Admin", profileData.role === "Courier", profileData.role === "Restaurant");
  }

  async function fetchOrders(userEmail, admin, courier, restaurant) {
    setLoadingOrders(true);
    const response = await fetch("http://localhost:8080/orders");
    const allOrders = await response.json();

    console.log(allOrders);

    if (admin || courier || restaurant) {
      setOrders(allOrders.reverse());
    } else {
      console.log("User email: ", userEmail);
      const userOrders = allOrders.filter((order) => order.userEmail === userEmail);
      console.log("User orders: ", userOrders);
      setOrders(userOrders.reverse());
    }
    setLoadingOrders(false);
  }

  if (loadingProfile) {
    return <div>Loading...</div>;
  }

  return (
    <section className="mt-8 max-w-2xl mx-auto">
      {popup && (
        <Popup
          togglePopup={() => setPopup(!popup)}
          setStar={setStar}
          star={star}
          comment={comment}
          setComment={setComment}
        />
      )}
      <UserTabs isAdmin={profile.isAdmin} isCourier={profile.isCourier} isRestaurant={profile.isRestaurant} />
      <OrdersList userEmail={profile.userEmail} isAdmin={profile.isAdmin} isCourier={profile.isCourier} isRestaurant={profile.isRestaurant} orders={orders} loading={loadingOrders} popup={popup} setPopup={setPopup} />
    </section>
  );
}
