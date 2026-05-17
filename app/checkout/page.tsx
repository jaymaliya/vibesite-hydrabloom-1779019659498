"use client";

import { useState } from "react";

export default function CheckoutPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [address, setAddress] = useState("");
  const [apartment, setApartment] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("California");
  const [zip, setZip] = useState("");
  const [discountCode, setDiscountCode] = useState("");

  const handleRazorpay = () => {
    if (!email || !firstName || !lastName || !address || !city || !zip) {
      alert("Please fill in all required fields.");
      return;
    }
    setIsLoading(true);
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => {
      new (window as any).Razorpay({
        key: "rzp_test_",
        amount: 4860,
        currency: "INR",
        name: "HydraBloom",
        description: "Purchase",
        handler: function (r: any) {
          setIsLoading(false);
        },
        modal: {
          ondismiss: function () {
            setIsLoading(false);
          },
        },
      }).open();
    };
    document.body.appendChild(script);
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 16px",
    borderRadius: "8px",
    border: "1px solid #dee2e6",
    backgroundColor: "#ffffff",
    color: "#212529",
    fontFamily: "Inter, sans-serif",
    fontSize: "14px",
    outline: "none",
    transition: "border-color 0.2s, box-shadow 0.2s",
  };

  return (
    <div
      className="flex flex-col min-h-screen antialiased"
      style={{
        backgroundColor: "#f8f9fa",
        color: "#212529",
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* Minimal Header */}
      <header
        className="border-b py-6 px-6 shadow-sm"
        style={{
          backgroundColor: "#ffffff",
          borderColor: "#dee2e6",
        }}
      >
        <div className="max-w-screen-xl mx-auto flex justify-between items-center">
          <a
            className="text-2xl font-black tracking-tighter"
            style={{
              fontFamily: "Public Sans, sans-serif",
              color: "#4a9b7f",
            }}
            href="#"
          >
            AQUAFLOW
          </a>
          <div
            className="flex items-center gap-2 text-sm font-medium"
            style={{
              fontFamily: "Public Sans, sans-serif",
              color: "#495057",
            }}
          >
            <span className="material-symbols-outlined">lock</span>
            Secure Checkout
          </div>
        </div>
      </header>

      <main className="flex-grow py-12 px-6 md:px-12 max-w-screen-xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column: Form Flow */}
        <div className="lg:col-span-7 space-y-8">
          {/* Breadcrumb / Progress */}
          <div
            className="flex items-center gap-4 text-sm font-medium"
            style={{
              fontFamily: "Public Sans, sans-serif",
              color: "#495057",
            }}
          >
            <span className="font-bold" style={{ color: "#4a9b7f" }}>
              Shipping
            </span>
            <span
              className="material-symbols-outlined"
              style={{ color: "#dee2e6" }}
            >
              chevron_right
            </span>
            <span>Payment</span>
            <span
              className="material-symbols-outlined"
              style={{ color: "#dee2e6" }}
            >
              chevron_right
            </span>
            <span>Review</span>
          </div>

          <h1
            className="text-3xl md:text-4xl font-bold tracking-tight"
            style={{
              fontFamily: "Public Sans, sans-serif",
              color: "#212529",
            }}
          >
            Shipping Details
          </h1>

          {/* Express Checkout Options */}
          <div className="space-y-4">
            <p
              className="text-sm font-medium"
              style={{ color: "#495057" }}
            >
              Express Checkout
            </p>
            <div className="grid grid-cols-2 gap-4">
              <button
                className="flex items-center justify-center gap-2 w-full py-3 rounded-lg font-medium transition-colors"
                style={{ backgroundColor: "#000000", color: "#ffffff" }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.backgroundColor =
                    "#1f2937")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.backgroundColor =
                    "#000000")
                }
              >
                Pay with ShopPay
              </button>
              <button
                className="flex items-center justify-center gap-2 w-full py-3 rounded-lg font-medium transition-colors"
                style={{ backgroundColor: "#FFC439", color: "#000000" }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.backgroundColor =
                    "#F4B625")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.backgroundColor =
                    "#FFC439")
                }
              >
                Pay with PayPal
              </button>
            </div>
            <div className="flex items-center py-4">
              <div
                className="flex-grow border-t"
                style={{ borderColor: "#dee2e6" }}
              ></div>
              <span
                className="flex-shrink-0 px-4 text-sm"
                style={{ color: "#495057" }}
              >
                OR
              </span>
              <div
                className="flex-grow border-t"
                style={{ borderColor: "#dee2e6" }}
              ></div>
            </div>
          </div>

          {/* Shipping Form */}
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-4">
              <h2
                className="text-xl font-bold"
                style={{
                  fontFamily: "Public Sans, sans-serif",
                  color: "#212529",
                }}
              >
                Contact Information
              </h2>
              <div>
                <label
                  className="block text-sm font-medium mb-1"
                  htmlFor="email"
                  style={{ color: "#495057" }}
                >
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={inputStyle}
                  onFocus={(e) => {
                    (e.target as HTMLElement).style.borderColor = "#4a9b7f";
                    (e.target as HTMLElement).style.boxShadow =
                      "0 0 0 1px #4a9b7f";
                  }}
                  onBlur={(e) => {
                    (e.target as HTMLElement).style.borderColor = "#dee2e6";
                    (e.target as HTMLElement).style.boxShadow = "none";
                  }}
                />
              </div>
            </div>

            <div className="space-y-4">
              <h2
                className="text-xl font-bold"
                style={{
                  fontFamily: "Public Sans, sans-serif",
                  color: "#212529",
                }}
              >
                Shipping Address
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    className="block text-sm font-medium mb-1"
                    htmlFor="firstName"
                    style={{ color: "#495057" }}
                  >
                    First Name
                  </label>
                  <input
                    id="firstName"
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    style={inputStyle}
                    onFocus={(e) => {
                      (e.target as HTMLElement).style.borderColor = "#4a9b7f";
                      (e.target as HTMLElement).style.boxShadow =
                        "0 0 0 1px #4a9b7f";
                    }}
                    onBlur={(e) => {
                      (e.target as HTMLElement).style.borderColor = "#dee2e6";
                      (e.target as HTMLElement).style.boxShadow = "none";
                    }}
                  />
                </div>
                <div>
                  <label
                    className="block text-sm font-medium mb-1"
                    htmlFor="lastName"
                    style={{ color: "#495057" }}
                  >
                    Last Name
                  </label>
                  <input
                    id="lastName"
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    style={inputStyle}
                    onFocus={(e) => {
                      (e.target as HTMLElement).style.borderColor = "#4a9b7f";
                      (e.target as HTMLElement).style.boxShadow =
                        "0 0 0 1px #4a9b7f";
                    }}
                    onBlur={(e) => {
                      (e.target as HTMLElement).style.borderColor = "#dee2e6";
                      (e.target as HTMLElement).style.boxShadow = "none";
                    }}
                  />
                </div>
              </div>
              <div>
                <label
                  className="block text-sm font-medium mb-1"
                  htmlFor="address"
                  style={{ color: "#495057" }}
                >
                  Address
                </label>
                <input
                  id="address"
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  style={inputStyle}
                  onFocus={(e) => {
                    (e.target as HTMLElement).style.borderColor = "#4a9b7f";
                    (e.target as HTMLElement).style.boxShadow =
                      "0 0 0 1px #4a9b7f";
                  }}
                  onBlur={(e) => {
                    (e.target as HTMLElement).style.borderColor = "#dee2e6";
                    (e.target as HTMLElement).style.boxShadow = "none";
                  }}
                />
              </div>
              <div>
                <label
                  className="block text-sm font-medium mb-1"
                  htmlFor="apartment"
                  style={{ color: "#495057" }}
                >
                  Apartment, suite, etc. (optional)
                </label>
                <input
                  id="apartment"
                  type="text"
                  value={apartment}
                  onChange={(e) => setApartment(e.target.value)}
                  style={inputStyle}
                  onFocus={(e) => {
                    (e.target as HTMLElement).style.borderColor = "#4a9b7f";
                    (e.target as HTMLElement).style.boxShadow =
                      "0 0 0 1px #4a9b7f";
                  }}
                  onBlur={(e) => {
                    (e.target as HTMLElement).style.borderColor = "#dee2e6";
                    (e.target as HTMLElement).style.boxShadow = "none";
                  }}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-1">
                  <label
                    className="block text-sm font-medium mb-1"
                    htmlFor="city"
                    style={{ color: "#495057" }}
                  >
                    City
                  </label>
                  <input
                    id="city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    style={inputStyle}
                    onFocus={(e) => {
                      (e.target as HTMLElement).style.borderColor = "#4a9b7f";
                      (e.target as HTMLElement).style.boxShadow =
                        "0 0 0 1px #4a9b7f";
                    }}
                    onBlur={(e) => {
                      (e.target as HTMLElement).style.borderColor = "#dee2e6";
                      (e.target as HTMLElement).style.boxShadow = "none";
                    }}
                  />
                </div>
                <div className="md:col-span-1">
                  <label
                    className="block text-sm font-medium mb-1"
                    htmlFor="state"
                    style={{ color: "#495057" }}
                  >
                    State
                  </label>
                  <select
                    id="state"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    style={inputStyle}
                    onFocus={(e) => {
                      (e.target as HTMLElement).style.borderColor = "#4a9b7f";
                      (e.target as HTMLElement).style.boxShadow =
                        "0 0 0 1px #4a9b7f";
                    }}
                    onBlur={(e) => {
                      (e.target as HTMLElement).style.borderColor = "#dee2e6";
                      (e.target as HTMLElement).style.boxShadow = "none";
                    }}
                  >
                    <option>California</option>
                    <option>New York</option>
                  </select>
                </div>
                <div className="md:col-span-1">
                  <label
                    className="block text-sm font-medium mb-1"
                    htmlFor="zip"
                    style={{ color: "#495057" }}
                  >
                    ZIP Code
                  </label>
                  <input
                    id="zip"
                    type="text"
                    value={zip}
                    onChange={(e) => setZip(e.target.value)}
                    style={inputStyle}
                    onFocus={(e) => {
                      (e.target as HTMLElement).style.borderColor = "#4a9b7f";
                      (e.target as HTMLElement).style.boxShadow =
                        "0 0 0 1px #4a9b7f";
                    }}
                    onBlur={(e) => {
                      (e.target as HTMLElement).style.borderColor = "#dee2e6";
                      (e.target as HTMLElement).style.boxShadow = "none";
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="pt-6">
              <button
                type="button"
                onClick={handleRazorpay}
                disabled={isLoading}
                className="w-full text-white font-bold text-lg py-4 rounded-xl transition-colors shadow-sm flex items-center justify-center gap-2"
                style={{
                  fontFamily: "Public Sans, sans-serif",
                  backgroundColor: isLoading ? "#3a7b64" : "#4a9b7f",
                }}
                onMouseEnter={(e) => {
                  if (!isLoading)
                    (e.currentTarget as HTMLElement).style.backgroundColor =
                      "#3a7b64";
                }}
                onMouseLeave={(e) => {
                  if (!isLoading)
                    (e.currentTarget as HTMLElement).style.backgroundColor =
                      "#4a9b7f";
                }}
              >
                {isLoading ? "Processing..." : "Continue to Payment"}
                {!isLoading && (
                  <span className="material-symbols-outlined">arrow_forward</span>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-5 relative">
          <div
            className="rounded-2xl p-6 md:p-8 border shadow-sm sticky top-8"
            style={{
              backgroundColor: "#ffffff",
              borderColor: "#dee2e6",
            }}
          >
            <h2
              className="text-xl font-bold border-b pb-4 mb-6"
              style={{
                fontFamily: "Public Sans, sans-serif",
                color: "#212529",
                borderColor: "#dee2e6",
              }}
            >
              Order Summary
            </h2>

            {/* Items */}
            <div className="space-y-6">
              {/* Item 1 */}
              <div className="flex gap-4">
                <div
                  className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 border relative"
                  style={{
                    backgroundColor: "#f8f9fa",
                    borderColor: "#dee2e6",
                  }}
                >
                  <img
                    alt="Product Image"
                    className="w-full h-full object-cover mix-blend-multiply"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBUW23TwCGuQ5m2-3fJsG8rYkZef4TrRv497aHAE10zTwOTbbKi2uaiKN1l0q0VDMTDCGAvisVzVXvNkCGzVd2_gaQq6oMhwPWLGejekhMRkTxB-xy4e9anA_2DFytgd4i3vKWUu59NumKeCU2NHfe1Be7Lcoatuh9FzCn8pyMTUlxb7ft5dMLTlM7ckwlo4MrBWqhgpgPj4dYzM6Q1_Kvav8H-y0wRwKYJWRWE3EVYeqPV4cMltMp9QZOemHqPgWBb9BI3T_xWG-28"
                  />
                  <div
                    className="absolute -top-2 -right-2 text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center border-2"
                    style={{
                      backgroundColor: "#212529",
                      color: "#ffffff",
                      borderColor: "#ffffff",
                    }}
                  >
                    1
                  </div>
                </div>
                <div className="flex-grow flex flex-col justify-center">
                  <h3
                    className="font-semibold"
                    style={{
                      fontFamily: "Public Sans, sans-serif",
                      color: "#212529",
                    }}
                  >
                    AQUAFLOW Core
                  </h3>
                  <p className="text-sm" style={{ color: "#495057" }}>
                    Ocean Blue / 32oz
                  </p>
                  <p
                    className="font-medium mt-1"
                    style={{ color: "#212529" }}
                  >
                    $45.00
                  </p>
                </div>
              </div>
            </div>

            {/* Discount Code */}
            <div
              className="mt-8 pt-6 border-t flex gap-2"
              style={{ borderColor: "#dee2e6" }}
            >
              <input
                className="flex-grow px-4 py-3 rounded-lg border text-sm"
                placeholder="Discount code"
                type="text"
                value={discountCode}
                onChange={(e) => setDiscountCode(e.target.value)}
                style={{
                  backgroundColor: "#ffffff",
                  borderColor: "#dee2e6",
                  color: "#212529",
                  fontFamily: "Inter, sans-serif",
                  outline: "none",
                }}
                onFocus={(e) => {
                  (e.target as HTMLElement).style.borderColor = "#4a9b7f";
                  (e.target as HTMLElement).style.boxShadow =
                    "0 0 0 1px #4a9b7f";
                }}
                onBlur={(e) => {
                  (e.target as HTMLElement).style.borderColor = "#dee2e6";
                  (e.target as HTMLElement).style.boxShadow = "none";
                }}
              />
              <button
                className="font-medium px-6 py-3 rounded-lg transition-colors"
                style={{
                  backgroundColor: "#e9ecef",
                  color: "#212529",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.backgroundColor =
                    "#dee2e6")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.backgroundColor =
                    "#e9ecef")
                }
              >
                Apply
              </button>
            </div>

            {/* Totals */}
            <div
              className="mt-6 pt-6 border-t space-y-3"
              style={{ borderColor: "#dee2e6" }}
            >
              <div
                className="flex justify-between"
                style={{ color: "#495057" }}
              >
                <span>Subtotal</span>
                <span className="font-medium" style={{ color: "#212529" }}>
                  $45.00
                </span>
              </div>
              <div
                className="flex justify-between"
                style={{ color: "#495057" }}
              >
                <span>Shipping</span>
                <span className="font-medium" style={{ color: "#212529" }}>
                  Calculated at next step
                </span>
              </div>
              <div
                className="flex justify-between"
                style={{ color: "#495057" }}
              >
                <span>Taxes</span>
                <span className="font-medium" style={{ color: "#212529" }}>
                  $3.60
                </span>
              </div>
            </div>

            <div
              className="mt-6 pt-6 border-t flex justify-between items-end"
              style={{ borderColor: "#dee2e6" }}
            >
              <span
                className="font-bold text-lg"
                style={{
                  fontFamily: "Public Sans, sans-serif",
                  color: "#212529",
                }}
              >
                Total
              </span>
              <div className="text-right">
                <span
                  className="text-sm mr-2"
                  style={{ color: "#495057" }}
                >
                  USD
                </span>
                <span
                  className="font-bold text-3xl"
                  style={{
                    fontFamily: "Public Sans, sans-serif",
                    color: "#212529",
                  }}
                >
                  $48.60
                </span>
              </div>
            </div>

            {/* Trust Badges */}
            <div
              className="mt-8 pt-6 border-t"
              style={{ borderColor: "#dee2e6" }}
            >
              <div
                className="flex items-center justify-center gap-6 opacity-70"
                style={{ color: "#495057" }}
              >
                <span
                  className="material-symbols-outlined"
                  style={{ fontSize: "30px" }}
                >
                  verified_user
                </span>
                <span
                  className="material-symbols-outlined"
                  style={{ fontSize: "30px" }}
                >
                  local_shipping
                </span>
                <span
                  className="material-symbols-outlined"
                  style={{ fontSize: "30px" }}
                >
                  credit_card
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Minimal Footer */}
      <footer
        className="border-t py-8 mt-auto"
        style={{
          backgroundColor: "#f8f9fa",
          borderColor: "#dee2e6",
        }}
      >
        <div className="max-w-screen-xl mx-auto px-6 text-center text-sm">
          <p
            style={{
              fontFamily: "Public Sans, sans-serif",
              color: "#495057",
            }}
          >
            © 2024 AQUAFLOW ERGONOMICS. All rights reserved.
          </p>
          <div className="flex justify-center gap-4 mt-4">
            {["Refund Policy", "Privacy Policy", "Terms of Service"].map(
              (item) => (
                <a
                  key={item}
                  className="transition-colors"
                  style={{
                    fontFamily: "Public Sans, sans-serif",
                    color: "#495057",
                  }}
                  href="#"
                  onMouseEnter={(e) =>
                    ((e.target as HTMLElement).style.color = "#4a9b7f")
                  }
                  onMouseLeave={(e) =>
                    ((e.target as HTMLElement).style.color = "#495057")
                  }
                >
                  {item}
                </a>
              )
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}