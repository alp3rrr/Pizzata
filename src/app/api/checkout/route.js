import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getServerSession } from "next-auth";
const stripe = require('stripe')("sk_test_51Mz5jiEUOEGxRiBHOx52qFAmuZM8qOpBv3Zq5Dyws2wGsXk7nCSZw4YdgBy54nRAkT9lpDn7MpNUW0atoFkknkwI0010eDq1g1");

export async function POST(req) {
    try {
        const { cartProducts, address, subtotal, deliveryFee } = await req.json();
        const session = await getServerSession(authOptions);
        const userEmail = session?.user?.email;

        const orderResponse = await fetch("http://localhost:8080/orders", { 
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                userEmail,
                ...address,
                cartProducts,
                paid: false,
            })
        });

        if (!orderResponse.ok) {
            throw new Error('Failed to create order');
        }

        console.log(deliveryFee);
        console.log(subtotal);
        const orderDoc = await orderResponse.json();

        const stripeLineItems = [{
            price_data: {
                currency: 'TRY',
                product_data: {
                    name: 'Order Items',
                },
                unit_amount: subtotal * 100, 
            },
            quantity: 1,
        }];

        const stripeSession = await stripe.checkout.sessions.create({
            line_items: stripeLineItems,
            mode: 'payment',
            customer_email: userEmail,
            success_url: 'http://localhost:3000/orders/' + orderDoc._id.toString() + '?clear-cart=1',
            cancel_url: 'http://localhost:3000/cart?canceled=1',
            metadata: { orderId: orderDoc._id },
            payment_intent_data: {
                metadata: { orderId: orderDoc._id },
            },
            shipping_options: [
                {
                    shipping_rate_data: {
                        display_name: 'Delivery fee',
                        type: 'fixed_amount',
                        fixed_amount: { amount: deliveryFee * 100, currency: 'TRY' },
                    },
                }
            ],
        });


        return new Response(JSON.stringify({ url: stripeSession.url }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
        });

    } catch (error) {
        console.error(error);
        return new Response(JSON.stringify({ error: error.message }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}
