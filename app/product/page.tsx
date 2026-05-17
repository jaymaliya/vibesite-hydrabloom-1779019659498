"use client";

import { useState } from "react";

export default function ProductPage() {
  const [activeFilter, setActiveFilter] = useState("All Capacities");

  const filters = ["All Capacities", "500ml", "750ml", "1L"];

  const handleRazorpay = (amount: number, description: string) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => {
      new (window as any).Razorpay({
        key: "rzp_test_",
        amount: amount * 100,
        currency: "INR",
        name: "HydraBloom",
        description: description,
        handler: function (r: any) {},
      }).open();
    };
    document.body.appendChild(script);
  };

  const products = [
    {
      name: "AQUAFLOW Classic",
      price: "$34.00",
      priceVal: 34,
      details: "750ml • Translucent Frost",
      badge: "Best Seller",
      badgeStyle: { backgroundColor: "#4A6289", color: "#FFFFFF" },
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBiyM_SjSwVqilVN92ZjlgGQgHPlLQbIEHd9zUPa3XH-PnMSzPNFrEHS-9TzIrDkDdoMzEFXDjYjiBTd63Aa4UcjW8BkVkd3bXF2VuFQaZUJp14rhAKscx_XvCEa-SvxhJ4I8V7ZYngLisnMgg34QB0rXOOFRcRTXNPykp8aWZ8Uv-1PwlUeNQj8hjb2avF6Wl0w1a8lIkPUoUH9KqwTMfxLYo3h-F253DCRp3H93Cw1DkGhfKjZuSPfPnQQUWWipzhgfqfhKaVMTjU",
      alt: "AQUAFLOW 750ml Classic",
    },
    {
      name: "AQUAFLOW Pro",
      price: "$42.00",
      priceVal: 42,
      details: "1L • Deep Frost",
      badge: null,
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCg3nTSgQBGcfFXEJY8C6Bti3vgYGHIN6wTOwkdGXEi6878RCNi20F2UUvhs6souJ9nwGwvAnrsMo0QPksAcK1XDGI_jsrUN9q72D9WzG_NOAYbeU3a7cd5pENLUtW3xHMbHtqHpEm9Xzn3RwtTtUMhWnU9iuq4eH0mjsn-wg54_LCekqzoyjC22J5GmkpNtkQVt4NZJt-MuEqaVWbmCgxLMjzPsTbaOdGN_MRFlf5ZCYBsQNupGdYTTPN3McKro73FwNSgFRsyk9z2",
      alt: "AQUAFLOW 1L Pro",
    },
    {
      name: "AQUAFLOW Swift",
      price: "$28.00",
      priceVal: 28,
      details: "500ml • Translucent Frost",
      badge: null,
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBLAbUfngY5MviUIOHrymLEOY2gj_o7rjmDuA9vuiuBObthHbGWXwDpZfwZL19msNu5vEI512sxIqyVIX0nkQ28BF95VTVhs8IeagX0kCO5BImkI-5V2KcbuxkBih1ns839kGMPj-szJW-gZkn6wVsk_Dc6uV_bN_2__EDA5CfVvDLdsz7JSPRJGOEZ-BNDxYDGjU7ozcM9We8LlzSMUzidmvYTmdzqxBgS7zeFQGiksiPLBXBn92ehnsdCmU_S66L_1Hlh6_uWPMrd",
      alt: "AQUAFLOW 500ml Swift",
    },
    {
      name: "AQUAFLOW Stealth",
      price: "$38.00",
      priceVal: 38,
      details: "750ml • Smoke Grey",
      badge: "Limited",
      badgeStyle: {
        backgroundColor: "#DFE2EB",
        color: "#43474E",
        border: "1px solid #C3C6CF",
      },
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCzB6lKXucyWLaw1qeMzvta-d1A9_FXv0ITenlorkYiOt3b4-MHynbLpDDAZyyCl7_whGXchUJlCg772EbiNd8VoE2ZPvgDQWQoGJsupAlTQ76p7zE3WuwKvbOz_P-qEAwn3nZeKfa6mCC0Z_siPZmtgMZERrrjp-imqJw2VNHw1daAgyN45pqRLOD2D_KlWVYWTF_AtSVAqEbYbOXlMmWh9f-w6I3qbelZWUlPV_KHTjhgNEPVB33S0TszcyQgBCcEvDW-408dnKFO",
      alt: "AQUAFLOW 750ml Midnight",
    },
  ];

  return (
    <div
      className="min-h-screen flex flex-col pt-24"
      style={{
        backgroundColor: "#FDFBFF",
        color: "#1A1C1E",
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* TopNavBar */}
      <header
        className="fixed top-0 w-full z-50 backdrop-blur-md border-b shadow-sm transition-all duration-300"
        style={{
          backgroundColor: "rgba(253,251,255,0.8)",
          borderColor: "#C3C6CF",
        }}
      >
        <div className="flex justify-between items-center px-6 py-4 md:px-12 max-w-screen-2xl mx-auto">
          <div
            className="text-2xl font-black tracking-tighter"
            style={{
              fontFamily: "Public Sans, sans-serif",
              color: "#1A365D",
            }}
          >
            AQUAFLOW
          </div>
          <nav className="hidden md:flex gap-8 items-center">
            {["Shop", "Features"].map((item) => (
              <a
                key={item}
                className="transition-all duration-300"
                style={{
                  fontFamily: "Public Sans, sans-serif",
                  color: "#43474E",
                }}
                href="#"
                onMouseEnter={(e) =>
                  ((e.target as HTMLElement).style.color = "#1A365D")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLElement).style.color = "#43474E")
                }
              >
                {item}
              </a>
            ))}
            <a
              className="border-b-2 font-bold pb-1 active:scale-95 transition-transform transition-all duration-300"
              style={{
                fontFamily: "Public Sans, sans-serif",
                color: "#1A365D",
                borderColor: "#1A365D",
                letterSpacing: "-0.025em",
              }}
              href="#"
            >
              Gallery
            </a>
            <a
              className="transition-all duration-300"
              style={{
                fontFamily: "Public Sans, sans-serif",
                color: "#43474E",
              }}
              href="#"
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = "#1A365D")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = "#43474E")
              }
            >
              Sustainability
            </a>
          </nav>
          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <input
                className="rounded-full px-4 py-2 pl-10 w-48 text-sm"
                placeholder="Search..."
                type="text"
                style={{
                  backgroundColor: "#DFE2EB",
                  border: "none",
                  color: "#1A1C1E",
                }}
              />
              <span
                className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-lg"
                style={{ color: "#43474E", fontSize: "18px" }}
              >
                search
              </span>
            </div>
            <button
              className="transition-all duration-300 active:scale-95"
              style={{ color: "#1A365D" }}
            >
              <span className="material-symbols-outlined">shopping_cart</span>
            </button>
            <button
              className="transition-all duration-300 active:scale-95"
              style={{ color: "#1A365D" }}
            >
              <span className="material-symbols-outlined">person</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow w-full max-w-screen-2xl mx-auto px-6 md:px-12 py-12">
        <div className="mb-12">
          <h1
            className="text-4xl md:text-5xl font-bold mb-4 tracking-tight"
            style={{
              fontFamily: "Public Sans, sans-serif",
              color: "#1A365D",
            }}
          >
            Product Gallery
          </h1>
          <p
            className="text-lg max-w-2xl"
            style={{ color: "#43474E" }}
          >
            Explore the ergonomic details, precision engineering, and intuitive
            design of the AQUAFLOW bottle. Designed for optimal hydration in any
            setting.
          </p>
        </div>

        {/* Filters */}
        <div
          className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6 rounded-2xl p-6"
          style={{ backgroundColor: "#F2F0F4" }}
        >
          <div className="flex flex-wrap gap-3">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className="px-5 py-2.5 rounded-full font-bold text-sm shadow-sm transition-opacity"
                style={{
                  fontFamily: "Public Sans, sans-serif",
                  backgroundColor:
                    activeFilter === f ? "#1A365D" : "#FDFBFF",
                  color:
                    activeFilter === f ? "#FFFFFF" : "#43474E",
                  border:
                    activeFilter === f ? "none" : "1px solid #C3C6CF",
                }}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <span
              className="text-sm font-medium"
              style={{
                fontFamily: "Public Sans, sans-serif",
                color: "#43474E",
              }}
            >
              Sort by:
            </span>
            <select
              className="rounded-lg px-4 py-2 text-sm"
              style={{
                backgroundColor: "#FDFBFF",
                border: "1px solid #C3C6CF",
                fontFamily: "Inter, sans-serif",
                color: "#1A1C1E",
              }}
            >
              <option>Newest Arrivals</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Popularity</option>
            </select>
          </div>
        </div>

        {/* Bento Grid Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-16">
          {/* Large Feature Image */}
          <div
            className="md:col-span-8 rounded-3xl overflow-hidden relative group"
            style={{
              aspectRatio: "4/3",
              backgroundColor: "#F2F0F4",
            }}
          >
            <img
              alt="AQUAFLOW Bottle Translucent Body"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJzU1wdZJSJbJ6SygJYm8tT-lw5WKE308JmCGZUpBIVWKXs0ky8VbYL7r-w8r47jvZLogQahzPStrluc95aBSAAOZ13c80oih-8xthJvAbFXXN8pLafmbR89WGd6wxblJvHAkQ2iFSqj-vKLj5f9vfIpcyxgEOtQiGHkNA9HJHolxL3s2AdEG-9pzZdZSlYPJqGbgRGI9gxk4GuASthdldiyD9EqdDJnRnzQQAuVSjk0sxtsW8qwailQQqeDN78csvnUzLZgAbxJTc"
            />
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8"
              style={{
                background: "linear-gradient(to top, rgba(0,0,0,0.5), transparent)",
              }}
            >
              <h3
                className="font-bold text-2xl mb-2"
                style={{
                  fontFamily: "Public Sans, sans-serif",
                  color: "#FFFFFF",
                }}
              >
                The Translucent Core
              </h3>
              <p
                className="text-sm max-w-md"
                style={{
                  fontFamily: "Inter, sans-serif",
                  color: "rgba(255,255,255,0.9)",
                }}
              >
                Precision engineered to monitor hydration levels effortlessly.
                The frosted texture provides an anti-slip grip while maintaining
                crystal clear visibility.
              </p>
            </div>
          </div>

          {/* Vertical Stack Right */}
          <div className="md:col-span-4 flex flex-col gap-6">
            {/* Detail View 1 */}
            <div
              className="rounded-3xl overflow-hidden relative group flex-1 min-h-[250px]"
              style={{ backgroundColor: "#F2F0F4" }}
            >
              <img
                alt="AQUAFLOW Flip-Top Cap"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMpM2ijmpFrURaguTjiKYgHATu4mejt5MNLXKt-YKj6xenV_3mbUhY8MGSeCV4wB1kgzvhdIP0JJ370nD31PBZlxnnJvtRH5F7QJJa_NEGCyXEG3NNHZIsj4l_I7PKVIWIWeNnF4Qx7ZW8Gs8hHGh-zr_AUSyaouesN7OM6C3lCR2kg6yQJhOiWrPe2VybfZYxFZZDwtOa_vhSzAIBiGOJ8YLkiLFVl-Z10PASreBGl_dWcGu8oWnecvUOSPltGLTnxeTVJvs03ibI"
              />
              <div
                className="absolute bottom-4 left-4 right-4 backdrop-blur p-4 rounded-xl shadow-sm"
                style={{ backgroundColor: "rgba(253,251,255,0.9)" }}
              >
                <h4
                  className="font-bold mb-1 text-sm"
                  style={{
                    fontFamily: "Public Sans, sans-serif",
                    color: "#1A365D",
                  }}
                >
                  One-Handed Operation
                </h4>
                <p
                  className="text-xs"
                  style={{ color: "#43474E" }}
                >
                  The royal blue flip-top mechanism.
                </p>
              </div>
            </div>

            {/* Detail View 2 */}
            <div
              className="rounded-3xl overflow-hidden relative group flex-1 min-h-[250px]"
              style={{ backgroundColor: "#F2F0F4" }}
            >
              <img
                alt="AQUAFLOW Textured Grip"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAuKgGvhiRBHyL-2eiXn5QpvSdabwZnzLJxXh6anAtYBYKgbFqUzWiRgbN4aUGqqqwMam2gPGZSng9ZZv2-Bs7_XInjyA-q0ljHOLjXjfkFd21gXklSdiYbOioERWbQJ0WVCbJk_r9HSMXRl1wjTPaqjyt1SDEMDqXUaQYNz0F2i6mpa-2wfgUHpj98KgGObN8uJ_Usto5wesB6L8tL4Vj1cS5ldH5MFaPgOUB0uvnqCw2nUVfu5OTREy7RZuGyW9wytSn7NNVA_wxO"
              />
              <div
                className="absolute bottom-4 left-4 right-4 backdrop-blur p-4 rounded-xl shadow-sm"
                style={{ backgroundColor: "rgba(253,251,255,0.9)" }}
              >
                <h4
                  className="font-bold mb-1 text-sm"
                  style={{
                    fontFamily: "Public Sans, sans-serif",
                    color: "#1A365D",
                  }}
                >
                  Tactile Confidence
                </h4>
                <p
                  className="text-xs"
                  style={{ color: "#43474E" }}
                >
                  Engineered lower-half grip texture.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid Section */}
        <div
          className="mb-8 flex justify-between items-end border-b pb-4"
          style={{ borderColor: "rgba(195,198,207,0.3)" }}
        >
          <h2
            className="text-2xl font-bold"
            style={{
              fontFamily: "Public Sans, sans-serif",
              color: "#1A1C1E",
            }}
          >
            Available Models
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, idx) => (
            <div
              key={idx}
              className="group flex flex-col rounded-2xl border overflow-hidden transition-all duration-300"
              style={{
                backgroundColor: "#FDFBFF",
                borderColor: "rgba(195,198,207,0.5)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 10px 15px -3px rgba(0,0,0,0.1)";
                (e.currentTarget as HTMLElement).style.borderColor =
                  "rgba(26,54,93,0.3)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
                (e.currentTarget as HTMLElement).style.borderColor =
                  "rgba(195,198,207,0.5)";
              }}
            >
              <div
                className="relative aspect-square p-6 flex items-center justify-center overflow-hidden"
                style={{ backgroundColor: "#F2F0F4" }}
              >
                {product.badge && (
                  <span
                    className="absolute top-4 left-4 text-xs font-bold px-2 py-1 rounded-md uppercase tracking-wider z-10"
                    style={product.badgeStyle}
                  >
                    {product.badge}
                  </span>
                )}
                <button
                  className="absolute top-4 right-4 z-10 rounded-full p-1.5 shadow-sm transition-colors"
                  style={{
                    color: "#43474E",
                    backgroundColor: "#FDFBFF",
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLElement).style.color = "#1A365D")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLElement).style.color = "#43474E")
                  }
                >
                  <span
                    className="material-symbols-outlined"
                    style={{ fontSize: "20px" }}
                  >
                    favorite
                  </span>
                </button>
                <img
                  alt={product.alt}
                  className="w-auto h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-110"
                  src={product.img}
                />
              </div>
              <div className="p-5 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                  <h3
                    className="font-bold text-lg leading-tight"
                    style={{
                      fontFamily: "Public Sans, sans-serif",
                      color: "#1A1C1E",
                    }}
                  >
                    {product.name}
                  </h3>
                  <span
                    className="font-bold"
                    style={{
                      fontFamily: "Inter, sans-serif",
                      color: "#1A365D",
                    }}
                  >
                    {product.price}
                  </span>
                </div>
                <p
                  className="text-sm mb-4 flex-grow"
                  style={{ color: "#43474E" }}
                >
                  {product.details}
                </p>
                <button
                  onClick={() =>
                    handleRazorpay(product.priceVal, product.name)
                  }
                  className="w-full py-3 font-bold rounded-xl flex items-center justify-center gap-2 transition-colors group-hover:text-white"
                  style={{
                    fontFamily: "Public Sans, sans-serif",
                    backgroundColor: "#FDFBFF",
                    border: "1px solid #1A365D",
                    color: "#1A365D",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.backgroundColor =
                      "#1A365D";
                    (e.currentTarget as HTMLElement).style.color = "#FFFFFF";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.backgroundColor =
                      "#FDFBFF";
                    (e.currentTarget as HTMLElement).style.color = "#1A365D";
                  }}
                >
                  <span
                    className="material-symbols-outlined"
                    style={{ fontSize: "18px" }}
                  >
                    add_shopping_cart
                  </span>
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer
        className="w-full mt-auto border-t"
        style={{
          backgroundColor: "#F2F0F4",
          borderColor: "rgba(195,198,207,0.1)",
        }}
      >
        <div className="flex flex-col md:flex-row justify-between items-center px-6 py-12 md:px-12 max-w-screen-2xl mx-auto gap-8">
          <div
            className="text-lg font-bold"
            style={{
              fontFamily: "Public Sans, sans-serif",
              color: "#1A1C1E",
            }}
          >
            AQUAFLOW
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            {["Privacy Policy", "Terms of Service", "Shipping", "Contact"].map(
              (item) => (
                <a
                  key={item}
                  className="transition-colors transition-opacity"
                  style={{
                    fontFamily: "Public Sans, sans-serif",
                    color: "#43474E",
                  }}
                  href="#"
                  onMouseEnter={(e) => {
                    (e.target as HTMLElement).style.color = "#1A365D";
                    (e.target as HTMLElement).style.opacity = "0.8";
                  }}
                  onMouseLeave={(e) => {
                    (e.target as HTMLElement).style.color = "#43474E";
                    (e.target as HTMLElement).style.opacity = "1";
                  }}
                >
                  {item}
                </a>
              )
            )}
          </div>
          <div
            className="text-center md:text-right"
            style={{
              fontFamily: "Public Sans, sans-serif",
              color: "#43474E",
            }}
          >
            © 2024 AQUAFLOW ERGONOMICS. DESIGNED FOR MOVEMENT.
          </div>
        </div>
      </footer>
    </div>
  );
}