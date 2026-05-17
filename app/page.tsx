"use client";

export default function HomePage() {
  const handleRazorpay = () => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => {
      new (window as any).Razorpay({
        key: "rzp_test_",
        amount: 3400 * 100,
        currency: "INR",
        name: "HydraBloom",
        description: "Purchase",
        handler: function (r: any) {},
      }).open();
    };
    document.body.appendChild(script);
  };

  return (
    <div
      className="antialiased min-h-screen flex flex-col"
      style={{
        backgroundColor: "#ffffff",
        color: "#191c1b",
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* TopNavBar */}
      <header
        className="backdrop-blur-md fixed top-0 w-full z-50 border-b shadow-sm"
        style={{
          backgroundColor: "rgba(255,255,255,0.8)",
          borderColor: "#bfc9c4",
        }}
      >
        <div className="flex justify-between items-center px-6 py-4 md:px-12 max-w-screen-2xl mx-auto">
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
          <nav
            className="hidden md:flex gap-8 items-center font-bold tracking-tight"
            style={{ fontFamily: "Public Sans, sans-serif" }}
          >
            {["Shop", "Features", "Gallery", "Sustainability"].map((item) => (
              <a
                key={item}
                className="transition-all duration-300 active:scale-95"
                style={{ color: "#404945" }}
                href="#"
                onMouseEnter={(e) =>
                  ((e.target as HTMLElement).style.color = "#4a9b7f")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLElement).style.color = "#404945")
                }
              >
                {item}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-4" style={{ color: "#4a9b7f" }}>
            <button
              aria-label="shopping_cart"
              className="transition-all duration-300 active:scale-95"
              style={{ color: "#4a9b7f" }}
            >
              <span className="material-symbols-outlined">shopping_cart</span>
            </button>
            <button
              aria-label="person"
              className="transition-all duration-300 active:scale-95"
              style={{ color: "#4a9b7f" }}
            >
              <span className="material-symbols-outlined">person</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-grow pt-24">
        {/* Hero Section */}
        <section
          className="relative w-full min-h-[819px] flex items-center justify-center overflow-hidden"
          style={{ backgroundColor: "#f4fbfa" }}
        >
          <div className="absolute inset-0 z-0">
            <img
              alt="Translucent blue water bottle"
              className="w-full h-full object-cover opacity-60"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5bGnMLiZK01xtcbhxdQEfxyGD-vFVYZzNoqWlEG87TmvQyfQqF8slYy4MqFJIazBqqGDyO5tPwyiNbU8nrp3IiWHFPdswaI_5GAqnvxq49-EaB7FEwtrlvGzAIxq0RjamUlXTCxkZYY1Lrk7zMEj9wBTnrtcwoTPKu2wNJM8EtorGyF5UOFrRyMTRtwSoE_W1zwjmZxUvV3ZIoEzYrJof6tO9KZBJZI17_KipHhvsvV4I_MSdAYd4RKFl_HgSk-ZHCL6vAzS7LZxe"
            />
          </div>
          <div className="relative z-10 text-center px-6 max-w-4xl mx-auto flex flex-col items-center">
            <h1
              className="font-black text-5xl md:text-7xl tracking-tighter mb-6 leading-tight"
              style={{
                fontFamily: "Public Sans, sans-serif",
                color: "#191c1b",
              }}
            >
              DESIGNED FOR
              <br />
              <span style={{ color: "#4a9b7f" }}>MOVEMENT.</span>
            </h1>
            <p
              className="text-xl md:text-2xl mb-10 max-w-2xl font-light"
              style={{
                fontFamily: "Inter, sans-serif",
                color: "#404945",
              }}
            >
              Experience the perfect harmony of ergonomic design and pure
              hydration. The AQUAFLOW bottle.
            </p>
            <button
              onClick={handleRazorpay}
              className="text-white font-bold py-4 px-10 rounded-full hover:bg-opacity-90 transition-all duration-300 shadow-lg active:scale-95 text-lg"
              style={{
                backgroundColor: "#4a9b7f",
                fontFamily: "Public Sans, sans-serif",
              }}
            >
              Shop Now
            </button>
          </div>
        </section>

        {/* Why Choose AQUAFLOW (Bento Grid) */}
        <section
          className="py-24 px-6 md:px-12 max-w-screen-2xl mx-auto"
          style={{ backgroundColor: "#ffffff" }}
        >
          <div className="text-center mb-16">
            <h2
              className="font-bold text-4xl tracking-tight mb-4"
              style={{
                fontFamily: "Public Sans, sans-serif",
                color: "#191c1b",
              }}
            >
              Why Choose AQUAFLOW
            </h2>
            <p
              className="text-lg max-w-2xl mx-auto"
              style={{
                fontFamily: "Inter, sans-serif",
                color: "#404945",
              }}
            >
              Engineered for your hand, designed for your life.
            </p>
          </div>
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            style={{ gridAutoRows: "300px" }}
          >
            {/* Card 1 - Large */}
            <div
              className="col-span-1 md:col-span-2 rounded-xl p-8 flex flex-col justify-end relative overflow-hidden group"
              style={{ backgroundColor: "#f4fbfa" }}
            >
              <img
                alt="Textured Grip"
                className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAndOHMsl9wUdn2hR-HxR_K2O2aDlRuZbY-euMvalIXjo8rMy-uH7BtiI53n7zG_f5NAX9xmzaYHin1xXSgABjK2YxiZ0YFtS2yWkvjde5gTnsBLeIUaN45yPcnbomLXwE2QeCFUIU1AlQdccMcuwk3nlQbu1FBrR3B8zzu9jvP2KGynPrBkTfH1Q-Nc9rb8XFZ5pV8fBdB1sVSN9jU2d5Q3N7y0p62NtmLDiv1xUd6UTtz9bSOc4blvUxOQaccV6M5AmX95nKJVyCW"
              />
              <div className="relative z-10">
                <h3
                  className="font-bold text-2xl mb-2"
                  style={{
                    fontFamily: "Public Sans, sans-serif",
                    color: "#191c1b",
                  }}
                >
                  Ergonomic Grip
                </h3>
                <p
                  style={{
                    fontFamily: "Inter, sans-serif",
                    color: "#404945",
                  }}
                >
                  Textured surface for a secure hold, even when wet.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div
              className="col-span-1 rounded-xl p-8 flex flex-col items-center justify-center text-center"
              style={{ backgroundColor: "#cce8de" }}
            >
              <span
                className="material-symbols-outlined text-5xl mb-4"
                style={{ color: "#4a9b7f", fontSize: "3rem" }}
              >
                water_drop
              </span>
              <h3
                className="font-bold text-xl mb-2"
                style={{
                  fontFamily: "Public Sans, sans-serif",
                  color: "#002116",
                }}
              >
                Leak-Proof
              </h3>
              <p
                className="text-sm"
                style={{
                  fontFamily: "Inter, sans-serif",
                  color: "rgba(0,33,22,0.8)",
                }}
              >
                Advanced sealing technology ensures zero spills.
              </p>
            </div>

            {/* Card 3 */}
            <div
              className="col-span-1 rounded-xl p-8 flex flex-col justify-between"
              style={{ backgroundColor: "#dce5e0" }}
            >
              <span
                className="material-symbols-outlined text-4xl"
                style={{ color: "#404945", fontSize: "2.25rem" }}
              >
                recycling
              </span>
              <div>
                <h3
                  className="font-bold text-xl mb-2"
                  style={{
                    fontFamily: "Public Sans, sans-serif",
                    color: "#191c1b",
                  }}
                >
                  Eco-Friendly
                </h3>
                <p
                  className="text-sm"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    color: "#404945",
                  }}
                >
                  Made from 100% recycled, BPA-free materials.
                </p>
              </div>
            </div>

            {/* Card 4 - Large */}
            <div
              className="col-span-1 md:col-span-2 rounded-xl p-8 flex flex-col justify-end relative overflow-hidden group"
              style={{ backgroundColor: "#f4fbfa" }}
            >
              <img
                alt="Flip-Top Cap"
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDb9WZVLyGuJQGXFMhNx5b8gZEXX4-SJZblypRKKkdzMhRwclrSSr1uGOgNcDWujRRdzwsIExbZJCziY9y1NAkrsWGeCLi87d8M6015XFn1sOltgoUWVAAyJuCPOIWSez2ipSSxWb64NnWm3sZV02S4V0Gy7ukdTgPMgSXjWYEJ1in1TsYi5-gEKsiU4KpJ0Rmq52Ueag9_RMUaFa8H1yMIoiwVVS8S39VnIbA2XudX1cxgVOm5-yZCUhPJDDGYEB3IDRPZzVC9Q2xt"
              />
              <div className="relative z-10">
                <h3
                  className="font-bold text-2xl mb-2"
                  style={{
                    fontFamily: "Public Sans, sans-serif",
                    color: "#191c1b",
                  }}
                >
                  One-Touch Flip Cap
                </h3>
                <p
                  style={{
                    fontFamily: "Inter, sans-serif",
                    color: "#404945",
                  }}
                >
                  Effortless hydration on the go with our secure, easy-open
                  mechanism.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        className="w-full mt-auto border-t"
        style={{
          backgroundColor: "#f4fbfa",
          borderColor: "#bfc9c4",
        }}
      >
        <div className="flex flex-col md:flex-row justify-between items-center px-6 py-12 md:px-12 max-w-screen-2xl mx-auto gap-8">
          <div
            className="text-lg font-bold tracking-tighter"
            style={{
              fontFamily: "Public Sans, sans-serif",
              color: "#191c1b",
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
                    color: "#404945",
                  }}
                  href="#"
                  onMouseEnter={(e) => {
                    (e.target as HTMLElement).style.color = "#4a9b7f";
                    (e.target as HTMLElement).style.opacity = "0.8";
                  }}
                  onMouseLeave={(e) => {
                    (e.target as HTMLElement).style.color = "#404945";
                    (e.target as HTMLElement).style.opacity = "1";
                  }}
                >
                  {item}
                </a>
              )
            )}
          </div>
          <div
            style={{
              fontFamily: "Public Sans, sans-serif",
              color: "#404945",
            }}
          >
            © 2024 AQUAFLOW ERGONOMICS. DESIGNED FOR MOVEMENT.
          </div>
        </div>
      </footer>
    </div>
  );
}