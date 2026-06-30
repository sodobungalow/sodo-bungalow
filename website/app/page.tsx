import Image from "next/image";

const AIRBNB_URL = "https://www.airbnb.com/rooms/1445236246524531495";
const VRBO_URL = "https://www.vrbo.com/4682025";

const gallery = [
  { src: "/pool-hero.jpg", alt: "Private pool and patio with outdoor seating", wide: true },
  { src: "/living-room.jpg", alt: "Open-concept living room and kitchen" },
  { src: "/living-room-2.jpg", alt: "Living room with large TV and hardwood floors" },
  { src: "/kitchen.jpg", alt: "Modern kitchen with marble countertops" },
  { src: "/bathroom.jpg", alt: "Renovated bathroom with sage tile walk-in shower" },
  { src: "/bedroom.jpg", alt: "Junior suite with full bed" },
  { src: "/living-kitchen.jpg", alt: "Kitchen bar and lounge area" },
  { src: "/backyard.jpg", alt: "Fenced backyard with pool and green lawn" },
];

const amenities = [
  { icon: "🏊", label: "Private Pool" },
  { icon: "🌊", label: "Lake Conway 1 min" },
  { icon: "🛏️", label: "5 Sleep Spaces" },
  { icon: "👨‍👩‍👧‍👦", label: "Sleeps up to 8" },
  { icon: "📶", label: "High-Speed Wi-Fi" },
  { icon: "📺", label: "3 Roku TVs" },
  { icon: "☕", label: "Nespresso Machine" },
  { icon: "🍳", label: "Full Kitchen" },
  { icon: "🌀", label: "Washer & Dryer" },
  { icon: "❄️", label: "Central A/C" },
  { icon: "🔥", label: "Electric Grill" },
  { icon: "🅿️", label: "Driveway + Carport" },
];

const locationHighlights = [
  { icon: "✈️", label: "MCO Airport", distance: "10 min" },
  { icon: "🏰", label: "Walt Disney World", distance: "25 min" },
  { icon: "🎬", label: "Universal Studios", distance: "20 min" },
  { icon: "🏥", label: "ORMC & MD Anderson", distance: "4 miles" },
  { icon: "🏟️", label: "Camping World Stadium", distance: "15 min" },
  { icon: "🎵", label: "Kia Center", distance: "10 min" },
];

const guestTypes = [
  {
    icon: "🏥",
    title: "Medical Families",
    description: "ORMC, MD Anderson, Winnie Palmer, and Arnold Palmer hospitals are all within 4 miles. A comfortable, private home base during a difficult time.",
  },
  {
    icon: "🏰",
    title: "Theme Park Families",
    description: "Disney, Universal, SeaWorld — all within 25 minutes. Come home to your own pool after a full day at the parks.",
  },
  {
    icon: "🏟️",
    title: "Sports & Concert Fans",
    description: "Camping World Stadium is 15 minutes away. Jaguars NFL home games start in 2027. Kia Center hosts major concerts year-round.",
  },
  {
    icon: "🌴",
    title: "Extended Stays",
    description: "2-night minimum with discounts for longer stays. A full kitchen, laundry, workspace, and private pool make it easy to settle in.",
  },
];

export default function PublicHomePage() {
  return (
    <div style={{ background: "#FAF7F2", minHeight: "100vh", fontFamily: "'Inter', system-ui, sans-serif", color: "#2C2C2C" }}>

      {/* NAV */}
      <nav style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "rgba(250,247,242,0.96)",
        backdropFilter: "blur(8px)",
        borderBottom: "1px solid rgba(0,0,0,0.08)",
        padding: "0 1.5rem",
      }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: "64px" }}>
          <div>
            <span style={{ fontFamily: "'Georgia', serif", fontSize: "1.25rem", fontWeight: 700, color: "#1E3A5F", letterSpacing: "-0.02em" }}>
              SODO Bungalow
            </span>
            <span style={{ display: "block", fontSize: "0.65rem", color: "#7B9E87", textTransform: "uppercase", letterSpacing: "0.1em", marginTop: "-2px" }}>
              Orlando, Florida
            </span>
          </div>
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <a
              href={AIRBNB_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: "8px 18px",
                background: "#FF5A5F",
                color: "white",
                borderRadius: "8px",
                fontSize: "0.8rem",
                fontWeight: 600,
                textDecoration: "none",
                whiteSpace: "nowrap",
              }}
            >
              Airbnb
            </a>
            <a
              href={VRBO_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: "8px 18px",
                background: "#1E3A5F",
                color: "white",
                borderRadius: "8px",
                fontSize: "0.8rem",
                fontWeight: 600,
                textDecoration: "none",
                whiteSpace: "nowrap",
              }}
            >
              VRBO
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <div style={{ position: "relative", height: "clamp(320px, 55vw, 640px)", overflow: "hidden" }}>
        <Image
          src="/pool-hero.jpg"
          alt="SODO Bungalow private pool patio"
          fill
          style={{ objectFit: "cover", objectPosition: "center 60%" }}
          priority
        />
        <div style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to bottom, rgba(30,58,95,0.1) 0%, rgba(30,58,95,0.75) 100%)",
        }} />
        <div style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: "clamp(1.5rem, 4vw, 3rem)",
          maxWidth: "1100px",
          margin: "0 auto",
        }}>
          <p style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.8)", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "0.5rem" }}>
            Orlando, Florida · Private Pool Home
          </p>
          <h1 style={{
            fontFamily: "'Georgia', serif",
            fontSize: "clamp(1.875rem, 5vw, 3.5rem)",
            fontWeight: 700,
            color: "white",
            lineHeight: 1.1,
            marginBottom: "1.25rem",
            maxWidth: "680px",
          }}>
            Your Orlando escape, with a private pool.
          </h1>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <a
              href={AIRBNB_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: "14px 28px",
                background: "#FF5A5F",
                color: "white",
                borderRadius: "10px",
                fontSize: "0.95rem",
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              Book on Airbnb
            </a>
            <a
              href={VRBO_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: "14px 28px",
                background: "white",
                color: "#1E3A5F",
                borderRadius: "10px",
                fontSize: "0.95rem",
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              Book on VRBO
            </a>
          </div>
        </div>
      </div>

      {/* STATS STRIP */}
      <div style={{ background: "#1E3A5F" }}>
        <div style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "1.125rem 1.5rem",
          display: "flex",
          gap: "clamp(1.25rem, 4vw, 3rem)",
          overflowX: "auto",
          flexWrap: "wrap",
        }}>
          {[
            ["5", "Sleep Spaces"],
            ["8", "Max Guests"],
            ["1 min", "to Lake Conway"],
            ["10 min", "to MCO Airport"],
            ["25 min", "to Disney"],
            ["4 miles", "to Hospitals"],
          ].map(([val, label]) => (
            <div key={label} style={{ textAlign: "center", flexShrink: 0 }}>
              <div style={{ fontFamily: "'Georgia', serif", fontSize: "1.375rem", fontWeight: 700, color: "white" }}>{val}</div>
              <div style={{ fontSize: "0.68rem", color: "rgba(255,255,255,0.6)", marginTop: "2px", whiteSpace: "nowrap" }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 1.5rem" }}>

        {/* PHOTO GALLERY */}
        <section style={{ padding: "3rem 0 2rem" }}>
          <h2 style={{ fontFamily: "'Georgia', serif", fontSize: "clamp(1.375rem, 3vw, 1.875rem)", fontWeight: 700, color: "#1E3A5F", marginBottom: "1.25rem" }}>
            Inside the Bungalow
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px" }}>
            {gallery.map((photo, i) => (
              <div
                key={photo.src}
                style={{
                  position: "relative",
                  aspectRatio: "4/3",
                  borderRadius: "12px",
                  overflow: "hidden",
                  gridColumn: i === 0 ? "1 / -1" : "auto",
                  aspectRatio: i === 0 ? "16/7" : "4/3",
                } as React.CSSProperties}
              >
                <Image src={photo.src} alt={photo.alt} fill style={{ objectFit: "cover" }} />
              </div>
            ))}
          </div>
        </section>

        {/* AMENITIES */}
        <section style={{ padding: "1.5rem 0 2rem" }}>
          <h2 style={{ fontFamily: "'Georgia', serif", fontSize: "clamp(1.375rem, 3vw, 1.875rem)", fontWeight: 700, color: "#1E3A5F", marginBottom: "1.25rem" }}>
            What&apos;s Included
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))", gap: "10px" }}>
            {amenities.map((a) => (
              <div
                key={a.label}
                style={{
                  background: "white",
                  borderRadius: "12px",
                  padding: "0.875rem 1rem",
                  border: "0.5px solid #e8e4de",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <span style={{ fontSize: "1.25rem" }}>{a.icon}</span>
                <span style={{ fontSize: "0.82rem", fontWeight: 500, color: "#2C2C2C" }}>{a.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ABOUT */}
        <section style={{ padding: "1.5rem 0 2rem" }}>
          <div style={{
            background: "#F5EDE3",
            borderRadius: "16px",
            padding: "clamp(1.5rem, 4vw, 2.5rem)",
            borderLeft: "5px solid #C4956A",
            maxWidth: "760px",
          }}>
            <h2 style={{ fontFamily: "'Georgia', serif", fontSize: "clamp(1.25rem, 3vw, 1.625rem)", fontWeight: 700, color: "#1E3A5F", marginBottom: "1rem" }}>
              A home with history.
            </h2>
            <p style={{ fontSize: "0.95rem", lineHeight: 1.8, color: "#4a3728", marginBottom: "1rem" }}>
              This home has been in our family since the 1960s — built in concrete when most of Orlando was still orange groves. It was our grandparents&apos; home, our hurricane shelter, and the place where our most treasured memories were made.
            </p>
            <p style={{ fontSize: "0.95rem", lineHeight: 1.8, color: "#4a3728" }}>
              After they passed, we lovingly remodeled it and decided to share it with the world. We hope you feel the warmth, the history, and the care that went into every detail. Make yourself at home — that&apos;s exactly what this place is meant to be.
            </p>
            <p style={{ fontFamily: "'Georgia', serif", fontSize: "1rem", fontStyle: "italic", color: "#C4956A", marginTop: "1.25rem" }}>
              — Carla &amp; Family
            </p>
          </div>
        </section>

        {/* LOCATION */}
        <section style={{ padding: "1.5rem 0 2rem" }}>
          <h2 style={{ fontFamily: "'Georgia', serif", fontSize: "clamp(1.375rem, 3vw, 1.875rem)", fontWeight: 700, color: "#1E3A5F", marginBottom: "0.5rem" }}>
            Central to everything.
          </h2>
          <p style={{ fontSize: "0.9rem", color: "#666", marginBottom: "1.25rem", lineHeight: 1.7, maxWidth: "640px" }}>
            Located in a quiet cul-de-sac in the SODO neighborhood — low traffic, easy access, minutes from all the things that bring people to Orlando.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))", gap: "10px" }}>
            {locationHighlights.map((loc) => (
              <div
                key={loc.label}
                style={{
                  background: "white",
                  borderRadius: "12px",
                  padding: "1rem 1.25rem",
                  border: "0.5px solid #e8e4de",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                }}
              >
                <span style={{ fontSize: "1.5rem", flexShrink: 0 }}>{loc.icon}</span>
                <div>
                  <div style={{ fontSize: "0.85rem", fontWeight: 600, color: "#1E3A5F" }}>{loc.label}</div>
                  <div style={{ fontSize: "0.72rem", color: "#7B9E87", marginTop: "2px" }}>{loc.distance} away</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PERFECT FOR */}
        <section style={{ padding: "1.5rem 0 2rem" }}>
          <h2 style={{ fontFamily: "'Georgia', serif", fontSize: "clamp(1.375rem, 3vw, 1.875rem)", fontWeight: 700, color: "#1E3A5F", marginBottom: "1.25rem" }}>
            Perfect for...
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))", gap: "12px" }}>
            {guestTypes.map((g) => (
              <div
                key={g.title}
                style={{
                  background: "white",
                  borderRadius: "14px",
                  padding: "1.25rem",
                  border: "0.5px solid #e8e4de",
                }}
              >
                <span style={{ fontSize: "1.75rem" }}>{g.icon}</span>
                <h3 style={{ fontFamily: "'Georgia', serif", fontSize: "1rem", fontWeight: 700, color: "#1E3A5F", margin: "0.5rem 0 0.375rem" }}>
                  {g.title}
                </h3>
                <p style={{ fontSize: "0.82rem", color: "#666", lineHeight: 1.6, margin: 0 }}>{g.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* BOOK NOW */}
        <section style={{ padding: "1.5rem 0 4rem" }}>
          <div style={{
            background: "#1E3A5F",
            borderRadius: "20px",
            padding: "clamp(2rem, 5vw, 3.5rem)",
            textAlign: "center",
          }}>
            <div style={{ fontSize: "2.5rem", marginBottom: "0.75rem" }}>🌴</div>
            <h2 style={{
              fontFamily: "'Georgia', serif",
              fontSize: "clamp(1.5rem, 4vw, 2.25rem)",
              fontWeight: 700,
              color: "white",
              marginBottom: "0.75rem",
              lineHeight: 1.2,
            }}>
              Ready to book your stay?
            </h2>
            <p style={{ fontSize: "0.95rem", color: "rgba(255,255,255,0.7)", marginBottom: "2rem", maxWidth: "460px", margin: "0 auto 2rem", lineHeight: 1.7 }}>
              2-night minimum · Sleeps up to 8 · Discounts for extended stays
            </p>
            <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
              <a
                href={AIRBNB_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: "16px 36px",
                  background: "#FF5A5F",
                  color: "white",
                  borderRadius: "12px",
                  fontSize: "1rem",
                  fontWeight: 700,
                  textDecoration: "none",
                }}
              >
                Book on Airbnb
              </a>
              <a
                href={VRBO_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: "16px 36px",
                  background: "white",
                  color: "#1E3A5F",
                  borderRadius: "12px",
                  fontSize: "1rem",
                  fontWeight: 700,
                  textDecoration: "none",
                }}
              >
                Book on VRBO
              </a>
            </div>
          </div>
        </section>

      </div>

      {/* FOOTER */}
      <footer style={{
        borderTop: "1px solid #e8e4de",
        background: "#FAF7F2",
        padding: "2rem 1.5rem",
        textAlign: "center",
      }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <p style={{ fontFamily: "'Georgia', serif", fontSize: "1rem", color: "#1E3A5F", marginBottom: "0.375rem" }}>
            SODO Bungalow
          </p>
          <p style={{ fontSize: "0.78rem", color: "#9B9B9B", marginBottom: "0.5rem" }}>
            5626 Birr Court · Orlando, FL 32809
          </p>
          <p style={{ fontSize: "0.72rem", color: "#bbb" }}>
            © 2025 SODO Bungalow · All rights reserved
          </p>
        </div>
      </footer>

    </div>
  );
}
