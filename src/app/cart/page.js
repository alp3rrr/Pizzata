"use client";
import { CartContext, cartProductPrice } from "@/components/AppContext";
import Trash from "@/components/icons/Trash";
import CartInputs from "@/components/layout/CartInputs";
import SectionHeaders from "@/components/layout/SectionHeaders";
import CartProduct from "@/components/menu/CartProduct";
import { useProfile } from "@/components/UseProfile";
import Image from "next/image";
import { useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function CartPage() {
  const { cartProducts, removeCartProduct } = useContext(CartContext);
  const [address, setAddress] = useState({});
  const [deliveryFee, setDeliveryFee] = useState([]);
  const { data: profileData } = useProfile();

  useEffect(() => {
    if (cartProducts?.length === 0) {
      setDeliveryFee(0);
      return;
    }

    fetch("http://localhost:8080/restaurants").then((res) => {
      res.json().then((restaurants) => {
        const res = restaurants.find(r => r._id == cartProducts[0].restaurant_id);
        setDeliveryFee(res ? res.deliveryFee : 0);
      });
    });
  }, []);



  useEffect(() => {
    if (profileData?.city) {
      const { name, phone, streetAddress, city, postalCode, country } = profileData;
      const addressFromProfile = {
        name,
        phone,
        streetAddress,
        city,
        postalCode,
        country,
      };

      console.log(addressFromProfile);

      setAddress(addressFromProfile);
    }
  }, [profileData]);
  
  let subtotal = 0;
  for (const p of cartProducts) {
    subtotal += cartProductPrice(p);
  }
  function handleAddressChange(propName, value) {
    setAddress((prevAddress) => ({ ...prevAddress, [propName]: value }));
  }

  if (cartProducts?.length === 0) {
    return (
      <section className="mt-8 text-center">
        <SectionHeaders mainHeader="BASKET" />
        <p className="mt-4">Your shopping cart is empty</p>
      </section>
    );
  }

  async function proceedToCheckout(ev) {
    ev.preventDefault();
    
    const promise = new Promise((resolve, reject) => {
      fetch('/api/checkout', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({
          address,
          cartProducts,
          subtotal,
          deliveryFee: deliveryFee ? deliveryFee : 0,
        }),
      }).then(async (response) => {
        if (response.ok) {
          resolve();
          const res = await response.json();
          window.location = res.url;
        } else {
          reject();
        }
      });
    });

    await toast.promise(promise, {
      loading: 'Preparing your order...',
      success: 'Redirecting to payment...',
      error: 'Something went wrong... Please try again later',
    })
  }


  return (
    <section className="mt-8">
      <div className="text-center">
        <SectionHeaders mainHeader="BASKET" />
      </div>
      <div className="mt-8 grid gap-8 grid-cols-2">
        <div>
          {cartProducts?.length === 0 && (
            <div>No products in your shopping cart</div>
          )}
          {cartProducts?.length > 0 &&
            cartProducts.map((product, index) => (
              <CartProduct
                key={index}
                product={product}
                onRemove={removeCartProduct}
                index={index}
              />
            ))}
          <div className="py-2 pr-16 flex justify-end items-center">
            <div className="text-gray-500">
                Subtotal:
              <br />
                Delivery:
              <br />
                Total:
            </div>
            <div className="font-semibold pl-2 text-right">
              ₺{subtotal}
              <br />
                ₺{(deliveryFee ? deliveryFee : 0)}
              <br />₺{subtotal + (deliveryFee ? deliveryFee : 0)}
            </div>
          </div>
        </div>
        <div className="bg-gray-100 p-4 rounded-lg">
          <h2>Checkout</h2>
          <form onSubmit={proceedToCheckout}>
            <CartInputs
              addressProps={address}
              setAddressProp={handleAddressChange}
            />
            <button type="submit">Pay ₺{subtotal + (deliveryFee ? deliveryFee : 0)}</button>
          </form>
        </div>
      </div>
    </section>
  );
}
