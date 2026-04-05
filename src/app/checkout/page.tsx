import { Metadata } from "next";
import CheckoutClient from "./CheckoutClient";
// import CheckoutClient from "./CheckoutClient";

export const metadata: Metadata = {
  title: "Secure Checkout | HP Store",
  description: "Securely input delivery protocols and finalize checkout workflows for HP hardware.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
