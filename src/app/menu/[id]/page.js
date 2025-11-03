"use client";
import SectionHeaders from "@/components/layout/SectionHeaders";
import MenuItem from "@/components/menu/MenuItem";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function MenuPage() {
  const [categories, setCategories] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const { id } = useParams();
  useEffect(() => {
    fetch("http://localhost:8080/categories").then((res) => {
      res.json().then((categories) => {
        console.log(categories);
        categories = categories.filter(c => c.restaurantId === id);
        setCategories(categories)
      });
    });
    fetch("http://localhost:8080/menuitems").then((res) => {
      res.json().then((menuItems) => {
        setMenuItems(menuItems);console.log(menuItems)
      });
    });
  }, []);
  return (
    <section className="mt-8">
      {categories?.length > 0 &&
        categories.map((c) => (
          <div key={c._id}>
            <div className="text-center">
              <SectionHeaders mainHeader={c.name} />
            </div>
            <div className="grid sm:grid-cols-3 gap-4 mt-6 mb-12">
              {menuItems
                .filter(
                  (item) => item.restaurant_id == id && item.category === c.name
                )
                .map((item) => (
                  <MenuItem key={item._id} {...item} />
                ))}
            </div>
          </div>
        ))}
    </section>
  );
}
