"use client";
import DeleteButton from "@/components/DeleteButton";
import Left from "@/components/icons/Left";
import EditableImage from "@/components/layout/EditableImage";
import MenuItemForm from "@/components/layout/MenuItemForm";
import UserTabs from "@/components/layout/UserTabs";
import { useProfile } from "@/components/UseProfile";
import Link from "next/link";
import { redirect, useParams } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function EditMenuItemPage() {
  const { id } = useParams();

  const [menuItem, setMenuItem] = useState(null);
  const [redirectToItems, setRedirectToItems] = useState(false);
  const { loading, data } = useProfile();

  
  useEffect(() => {
    fetch('http://localhost:8080/menuitems').then(res => {
      res.json().then(items => {
        const item = items.find(i => i._id === id);
        setMenuItem(item);
      });
    });
  }, []);


  async function handleFormSubmit(ev, data) {
    ev.preventDefault();

    console.log(data);
    data._id = id;
    data.restaurant_id = menuItem.restaurant_id;

    const res = await fetch("http://localhost:8080/menuitems", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (res.status !== 200) {
      toast.error("Failed to update menu item");
      return;
    }

    toast.success("Menu item updated successfully");

    setRedirectToItems(true);
  }

  async function handleDeleteClick() {
    console.log("delete click id:", id);
    const res = await fetch(`http://localhost:8080/menuitems`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        _id: id,
      }),
    });

    if (res.status !== 200) {
      toast.error("Failed to delete menu item");
      return;
    }

    setRedirectToItems(true);
  }

  if (redirectToItems) {
    return redirect("/menu-items");
  }

  if (loading) {
    return "Loading user info...";
  }

  if (data.role !== "Restaurant") {
    return "Not an restaurant.";
  }

  return (
    <section className="mt-8">
      <UserTabs isAdmin={false} isCourier={false} isRestaurant={true} />
      <div className="max-w-2xl mx-auto mt-8">
        <Link href={"/menu-items"} className="button">
          <Left />
          <span>Show all menu items</span>
        </Link>
      </div>
      <MenuItemForm menuItem={menuItem} onSubmit={handleFormSubmit} />
      <div className="max-w-md mx-auto mt-2">
        <div className="max-w-xs ml-auto pl-4">
          <DeleteButton
            label="Delete this menu item"
            onDelete={handleDeleteClick}
          />
        </div>
      </div>
    </section>
  );
}
