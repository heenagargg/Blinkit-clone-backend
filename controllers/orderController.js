import mongoose from "mongoose";
import Stripe from "../config/stripe.js";
import cartProductModel from "../models/cartProductModel.js";
import OrderModel from "../models/orderModel.js";
import UserModel from "../models/userModel.js";

export const cashOnDeliveryOrder = async (req, res) => {
  try {
    const userId = req.userId; //middleware
    const { list_items, totalAmt, addressId, subTotalAmt } = req.body;

    const payload = list_items.map((el) => {
      return {
        userId: userId,
        orderId: `ORD-${new mongoose.Types.ObjectId()}`,
        productId: el.productId._id,
        product_details: {
          name: el.productId.name,
          image: el.productId.image,
        },
        paymentId: "",
        payment_status: "CASH ON DELIVERY",
        delivery_address: addressId,
        subTotalAmt: subTotalAmt,
        totalAmt: totalAmt,
      };
    });

    const generatedOrder = await OrderModel.insertMany(payload);

    //remove from the code

    const removeCartItems = await cartProductModel.deleteMany({
      userId: userId,
    });
    const updateInUser = await UserModel.updateOne( 
      { _id: userId },
      { shopping_cart: [] }
    );

    return res.json({
      message: "Order done successfully",
      success: true,
      data: generatedOrder,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || error,
    });
  }
};

export const priceWithDiscount = (price, dis = 1) => {
  const discountAmount = Math.ceil((Number(price) * Number(dis)) / 100);
  const actualPrice = Number(price) - Number(discountAmount);
  return Math.round(actualPrice);
};

export const paymentController = async (req, res) => {
  try {
    const userId = req.userId; //middleware
    const { list_items, totalAmt, addressId, subTotalAmt } = req.body;

    const user = await UserModel.findById(userId);

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User not found",
      });
    }
    // Stripe requires you to send the purchase items in a specific format called line_items.
    const line_items = list_items.map((item) => {
      return {
        price_data: {
          currency: "inr", // Currency in 3-letter ISO format
          product_data: {
            name: item.productId.name, // Product name (shown in checkout)
            images: item.productId.image, // Product image(s)
            metadata: {
              productId: item.productId._id, // (Optional) extra data you want to track
            },
          },
          unit_amount:
            priceWithDiscount(item.productId.price, item.productId.discount) *
            100, //Price per unit in *paise* (₹270 x 100)
        },
        adjustable_quantity: {
          enabled: true, // Allows user to change quantity in checkout
          minimum: 1, // Minimum quantity
        },
        quantity: item.quantity, // Quantity user wants to buy
      };
    });

    //Create Stripe Checkout Session

    const params = {
      submit_type: "pay",
      mode: "payment",
      payment_method_types: ["card"],
      customer_email: user.email,
      metadata: {
        userId: userId,
        addressId: addressId,
      },
      line_items: line_items,
      success_url: `${process.env.FRONTEND_URL}/success`,
      cancel_url: `${process.env.FRONTEND_URL}/cancel`,
    };

    const session = await Stripe.checkout.sessions.create(params);

    return res.status(200).json({ url: session.url, data: params });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || error,
    });
  }
};

export const verifyPayment = async (req, res) => {
  try {
    const session = await Stripe.checkout.sessions.retrieve(req.body.sessionId);
    console.log("session----------", session);
    return res.status(200).json({ paymentStatus: session.payment_status }); // "paid" | "unpaid" | "no_payment_required"
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || error,
    });
  }
};

const getOrderProductItems = async ({
  lineItems,
  userId,
  addressId,
  paymentId,
  payment_status,
}) => {
  const productList = [];

  if (lineItems?.data?.length) {
    for (const item of lineItems.data) {
      const product = await Stripe.products.retrieve(item.price.product);
      const payload = {
        userId: userId,
        orderId: `ORD-${new mongoose.Types.ObjectId()}`,
        productId: product.metadata.productId,
        product_details: {
          name: product.name,
          image: product.images,
        },
        paymentId: paymentId,
        payment_status: payment_status,
        delivery_address: addressId,
        subTotalAmt: Number(item.amount_total / 100),
        totalAmt: Number(item.amount_total / 100),
      };
      productList.push(payload);
    }
  }

  return productList;
};

//http://localhost:5080/api/order/webhook
export const webhookStripe = async (req, res) => {
  const event = req.body;
  const endPointSecret = process.env.STRIPE_ENDPOINT_WEBHOOK_SECRET_KEY;

  // console.log("event", event);
  switch (event.type) {
    case "checkout.session.completed":
      const session = event.data.object;
      const lineItems = await Stripe.checkout.sessions.listLineItems(
        session.id
      );
      const userId = session.metadata.userId;
      const orderProduct = await getOrderProductItems({
        lineItems: lineItems,
        userId: userId,
        addressId: session.metadata.addressId,
        paymentId: session.payment_intent,
        payment_status: session.payment_status,
      });

      const order = await OrderModel.insertMany(orderProduct);

      if (Boolean(order[0])) {
        const removeCartItems = await UserModel.findByIdAndUpdate(userId, {
          shopping_cart: [],
        });
        const removeCartProductDB = await cartProductModel.deleteMany({
          userId: userId,
        });
      }
      // console.log("line items", lineItems);
      break;
    // ... handle other event types
    default:
      console.log(`Unhandled event type ${event.type}`);
  }
  res.json({ received: true });
};

export const getOrderDetails = async (req, res) => {
  try {
    const userId = req.userId; //order id

    const orderList = await OrderModel.find({ userId: userId })
      .sort({
        createdAt: -1,
      })
      .populate("delivery_address");

    return res.status(201).json({
      success: true,
      message: "Order details fetched successfully",
      data: orderList,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || error,
    });
  }
};

// webook listen commands:
// 1. stripe login
// 2. stripe listen --forward-to localhost:5080/api/order/webhook
// Doc link : https://docs.stripe.com/wb/webhooks

// Here’s the full payment + order flow now that you’ve seen all parts:

// 🛒 Frontend → sends products + address to /paymentController
// 💳 paymentController → creates Stripe checkout session
// 🌐 User pays on Stripe → Stripe calls your webhook
// ⚙️ Webhook → gets payment_intent and retrieves all lineItems
// 🧾 getOrderProductItems() → builds an array of order documents
// 💾 Backend → inserts them into your OrderModel in MongoDB
// 📤 Responds → confirms “Order placed successfully”
