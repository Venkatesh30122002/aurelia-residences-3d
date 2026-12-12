
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

import BookingForm from "@/components/sections/BookingForm";
import VirtualTour from "@/components/sections/VirtualTour";
import FloorApartments from "@/components/3d/FloorApartments";

type Apartment = {
  id: string;
  floor: number;
  bedrooms: number;
  bathrooms: number;
  area: number;
  balconies: number;
  status: "Available" | "Booked";
};

const floorDetails = [
  { name: "Ground Floor", description: "Elegant residences with convenient access." },
  { name: "First Floor", description: "Comfortable residences with modern layouts." },
  { name: "Second Floor", description: "Spacious apartments with premium interiors." },
  { name: "Third Floor", description: "Beautiful homes with open living spaces." },
  { name: "Fourth Floor", description: "Premium residences with elegant designs." },
  { name: "Fifth Floor", description: "Luxury apartments with scenic views." },
  { name: "Sixth Floor", description: "Exclusive homes with refined comfort." },
  { name: "Seventh Floor", description: "Prestigious residences with elevated views." },
];

const apartmentDetails: Apartment[] = [
  { id: "G01", floor: 0, bedrooms: 2, bathrooms: 2, area: 1250, balconies: 1, status: "Available" },
  { id: "G02", floor: 0, bedrooms: 3, bathrooms: 2, area: 1650, balconies: 2, status: "Booked" },

  { id: "101", floor: 1, bedrooms: 2, bathrooms: 2, area: 1250, balconies: 1, status: "Available" },
  { id: "102", floor: 1, bedrooms: 3, bathrooms: 3, area: 1850, balconies: 2, status: "Available" },

  { id: "201", floor: 2, bedrooms: 2, bathrooms: 2, area: 1350, balconies: 1, status: "Booked" },
  { id: "202", floor: 2, bedrooms: 3, bathrooms: 3, area: 1850, balconies: 2, status: "Available" },

  { id: "301", floor: 3, bedrooms: 2, bathrooms: 2, area: 1350, balconies: 1, status: "Available" },
  { id: "302", floor: 3, bedrooms: 3, bathrooms: 3, area: 1850, balconies: 2, status: "Available" },

  { id: "401", floor: 4, bedrooms: 2, bathrooms: 2, area: 1350, balconies: 1, status: "Available" },
  { id: "402", floor: 4, bedrooms: 3, bathrooms: 3, area: 1850, balconies: 2, status: "Available" },

  { id: "501", floor: 5, bedrooms: 2, bathrooms: 2, area: 1350, balconies: 1, status: "Booked" },
  { id: "502", floor: 5, bedrooms: 3, bathrooms: 3, area: 1850, balconies: 2, status: "Available" },

  { id: "601", floor: 6, bedrooms: 2, bathrooms: 2, area: 1350, balconies: 1, status: "Available" },
  { id: "602", floor: 6, bedrooms: 3, bathrooms: 3, area: 1850, balconies: 2, status: "Available" },

  { id: "701", floor: 7, bedrooms: 2, bathrooms: 2, area: 1350, balconies: 1, status: "Available" },
  { id: "702", floor: 7, bedrooms: 3, bathrooms: 3, area: 1850, balconies: 2, status: "Available" },
];

function BuildingFloor({
  floor,
  selected,
}: {
  floor: number;
  selected: boolean;
}) {
  const floorHeight = 0.85;
  const y = floor * floorHeight + 0.5;

  return (
    <group position={[0, y, 0]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[3.8, 0.78, 2.8]} />
        <meshStandardMaterial
          color={selected ? "#d7b56d" : "#d5d2c8"}
          emissive={selected ? "#9b7130" : "#000000"}
          emissiveIntensity={selected ? 0.35 : 0}
          roughness={0.35}
          metalness={0.15}
        />
      </mesh>

      {[-1.25, -0.42, 0.42, 1.25].map((x) => (
        <mesh key={x} position={[x, 0, 1.41]}>
          <boxGeometry args={[0.48, 0.43, 0.035]} />
          <meshStandardMaterial
            color="#263b3a"
            metalness={0.6}
            roughness={0.2}
          />
        </mesh>
      ))}

      {[-0.7, 0.7].map((z) => (
        <mesh
          key={z}
          position={[1.92, 0, z]}
          rotation={[0, Math.PI / 2, 0]}
        >
          <boxGeometry args={[0.48, 0.43, 0.035]} />
          <meshStandardMaterial
            color="#263b3a"
            metalness={0.6}
            roughness={0.2}
          />
        </mesh>
      ))}

      <mesh position={[0, -0.39, 0]}>
        <boxGeometry args={[3.95, 0.08, 2.95]} />
        <meshStandardMaterial color="#b39b70" />
      </mesh>

      <mesh position={[0, -0.12, 1.58]}>
        <boxGeometry args={[3.5, 0.08, 0.55]} />
        <meshStandardMaterial color="#b89b68" />
      </mesh>
    </group>
  );
}

function Building({ selectedFloor }: { selectedFloor: number }) {
  const floors = Array.from({ length: 8 }, (_, index) => index);

  return (
    <group>
      {floors.map((floor) => (
        <BuildingFloor
          key={floor}
          floor={floor}
          selected={floor === selectedFloor}
        />
      ))}

      <mesh position={[0, 7.35, 0]} castShadow>
        <boxGeometry args={[4.1, 0.25, 3.1]} />
        <meshStandardMaterial color="#b89b68" />
      </mesh>

      <mesh position={[0, -0.1, 0]} receiveShadow>
        <boxGeometry args={[5.2, 0.2, 4.2]} />
        <meshStandardMaterial color="#65766a" />
      </mesh>
    </group>
  );
}

function BuildingScene({ selectedFloor }: { selectedFloor: number }) {
  return (
    <>
      <ambientLight intensity={1.3} />

      <directionalLight
        position={[8, 12, 8]}
        intensity={2.2}
        castShadow
      />

      <pointLight position={[-5, 5, -5]} intensity={1.1} />

      <Building selectedFloor={selectedFloor} />

      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.25, 0]}
        receiveShadow
      >
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#263b34" />
      </mesh>

      <OrbitControls
        enablePan={false}
        minDistance={7}
        maxDistance={19}
        minPolarAngle={0.25}
        maxPolarAngle={Math.PI / 2.05}
        target={[0, 3.4, 0]}
      />
    </>
  );
}

export default function Home() {
  // Mobile navigation state
  const [menuOpen, setMenuOpen] = useState(false);

  const [selectedFloor, setSelectedFloor] = useState(0);
  const [selectedApartment, setSelectedApartment] = useState<string | null>(null);

  const floorPlanRef = useRef<HTMLElement | null>(null);

  const currentApartments = useMemo(
    () =>
      apartmentDetails.filter(
        (apartment) => apartment.floor === selectedFloor
      ),
    [selectedFloor]
  );

  const selectedApartmentInfo = apartmentDetails.find(
    (apartment) => apartment.id === selectedApartment
  );

  useEffect(() => {
    if (selectedApartment && floorPlanRef.current) {
      floorPlanRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [selectedApartment]);

  const handleFloorChange = (floor: number) => {
    setSelectedFloor(floor);
    setSelectedApartment(null);
  };

  const handleApartmentSelect = (apartment: Apartment) => {
    if (apartment.status !== "Available") return;
    setSelectedApartment(apartment.id);
  };

  return (
    <main>
      {/* NAVIGATION */}
      <nav className="navbar">
        <a
          href="#home"
          className="brand"
          onClick={() => setMenuOpen(false)}
        >
          AURELIA<span> RESIDENCES</span>
        </a>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <div
          id="main-navigation"
          className={`nav-links ${menuOpen ? "nav-open" : ""}`}
        >
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#residences" onClick={() => setMenuOpen(false)}>Residences</a>
          <a href="#virtual-tour" onClick={() => setMenuOpen(false)}>Virtual Tour</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </div>

        <a
          href="#contact"
          className="nav-cta"
          onClick={() => setMenuOpen(false)}
        >
          Book a Viewing
        </a>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-3d-background">
          <Canvas
            shadows
            camera={{ position: [11, 8, 13], fov: 40 }}
          >
            <BuildingScene selectedFloor={selectedFloor} />
          </Canvas>
        </div>

        <div className="hero-overlay" />

        <div className="hero-content">
          <p className="eyebrow">A NEW STANDARD OF LUXURY</p>

          <h1>Live Above the Ordinary.</h1>

          <p>
            Discover thoughtfully designed residences where elegance meets
            everyday comfort.
          </p>

          <div className="hero-actions">
            <a href="#residences" className="primary-button">
              Explore Residences
            </a>

            <a href="#virtual-tour" className="secondary-button">
              Take a Virtual Tour
            </a>
          </div>
        </div>

        <div className="hero-bottom-label">
          <span>01 / 08</span>
          <span>HYDERABAD · INDIA</span>
        </div>
      </section>

      {/* FLOOR EXPLORER */}
      <section className="section building-section" id="residences">
        <div className="section-heading">
          <p className="eyebrow">EXPLORE YOUR HOME</p>
          <h2>Discover Every Floor</h2>
          <p>
            Select a floor to explore its residences and discover your ideal
            apartment.
          </p>
        </div>

        <div className="building-explorer">
          <div className="floor-selector">
            <p className="small-heading">SELECT A FLOOR</p>

            {floorDetails.map((floor, index) => (
              <button
                key={floor.name}
                className={`floor-button ${
                  selectedFloor === index ? "active" : ""
                }`}
                onClick={() => handleFloorChange(index)}
                aria-pressed={selectedFloor === index}
              >
                <span>{floor.name}</span>

                <span className="floor-number">
                  {String(index).padStart(2, "0")}
                </span>
              </button>
            ))}
          </div>

          <div className="floor-information">
            <div className="floor-3d-view">
              <Canvas camera={{ position: [7, 5, 8], fov: 42 }}>
                <ambientLight intensity={1.4} />
                <directionalLight position={[6, 8, 5]} intensity={2} />

                <Building selectedFloor={selectedFloor} />

                <OrbitControls
                  enablePan={false}
                  minDistance={6}
                  maxDistance={13}
                  target={[0, 3.2, 0]}
                />
              </Canvas>

              <span className="floor-3d-hint">
                Drag to rotate · Scroll to zoom
              </span>
            </div>

            <div className="floor-description">
              <div>
                <p className="eyebrow">CURRENTLY EXPLORING</p>

                <h3>{floorDetails[selectedFloor].name}</h3>

                <p>{floorDetails[selectedFloor].description}</p>
              </div>

              <a href="#floor-apartments" className="text-link">
                Explore Apartments ↓
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* APARTMENT EXPLORER */}
      <section className="section apartments-section" id="floor-apartments">
        <div className="section-heading">
          <p className="eyebrow">FIND YOUR SPACE</p>

          <h2>Available Residences</h2>

          <p>
            Explore the apartments on {floorDetails[selectedFloor].name}.
          </p>
        </div>

        <div className="floor-3d-section">
          <FloorApartments
            apartments={currentApartments}
            selectedApartment={selectedApartment}
            onSelectApartment={(id) => {
              const apartment = currentApartments.find(
                (item) => item.id === id
              );

              if (apartment) handleApartmentSelect(apartment);
            }}
          />
        </div>

        <div className="apartment-grid">
          {currentApartments.map((apartment) => (
            <article
              key={apartment.id}
              className={`apartment-card ${
                selectedApartment === apartment.id ? "selected" : ""
              }`}
            >
              <div className="apartment-card-top">
                <span className="apartment-number">
                  Apartment {apartment.id}
                </span>

                <span
                  className={`apartment-status ${apartment.status.toLowerCase()}`}
                >
                  {apartment.status}
                </span>
              </div>

              <h3>{apartment.bedrooms} Bedroom Residence</h3>

              <div className="apartment-features">
                <span>{apartment.bedrooms} Beds</span>
                <span>{apartment.bathrooms} Baths</span>
                <span>{apartment.balconies} Balconies</span>
              </div>

              <p className="apartment-area">
                {apartment.area.toLocaleString("en-IN")} sq.ft.
              </p>

              <button
                className="apartment-select-button"
                disabled={apartment.status !== "Available"}
                onClick={() => handleApartmentSelect(apartment)}
              >
                {apartment.status === "Booked"
                  ? "Currently Booked"
                  : selectedApartment === apartment.id
                    ? "Selected"
                    : "View Apartment"}
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* DYNAMIC APARTMENT FLOOR PLAN */}
      {selectedApartmentInfo && (
        <section
          className="section floor-plan-section"
          id="floor-plan"
          ref={floorPlanRef}
        >
          <div className="section-heading">
            <p className="eyebrow">YOUR FUTURE HOME</p>

            <h2>Apartment {selectedApartmentInfo.id}</h2>

            <p>
              Explore the layout and room arrangement of your selected
              residence.
            </p>
          </div>

          <div className="floor-plan-layout">
            <div className="floor-plan">
              {Array.from(
                { length: selectedApartmentInfo.balconies },
                (_, index) => (
                  <div className="room balcony" key={`balcony-${index}`}>
                    Balcony {index + 1}
                  </div>
                )
              )}

              <div className="room living-room">Living Room</div>

              <div className="room kitchen">Kitchen</div>

              {Array.from(
                { length: selectedApartmentInfo.bedrooms },
                (_, index) => (
                  <div className="room bedroom" key={`bedroom-${index}`}>
                    Bedroom {index + 1}
                  </div>
                )
              )}

              {Array.from(
                { length: selectedApartmentInfo.bathrooms },
                (_, index) => (
                  <div className="room bathroom" key={`bathroom-${index}`}>
                    Bathroom {index + 1}
                  </div>
                )
              )}
            </div>

            <div className="floor-plan-details">
              <p className="eyebrow">RESIDENCE DETAILS</p>

              <h3>Designed Around You</h3>

              <p>
                A thoughtfully planned layout designed to bring comfort,
                functionality and elegance into everyday living.
              </p>

              <ul>
                <li>{selectedApartmentInfo.bedrooms} Bedrooms</li>
                <li>{selectedApartmentInfo.bathrooms} Bathrooms</li>
                <li>
                  {selectedApartmentInfo.area.toLocaleString("en-IN")} sq.ft.
                </li>
                <li>{selectedApartmentInfo.balconies} Balconies</li>
              </ul>

              <a href="#contact" className="primary-button">
                Book This Residence
              </a>
            </div>
          </div>
        </section>
      )}

      {/* VIRTUAL TOUR */}
      <VirtualTour />

      {/* ABOUT */}
      <section className="section about-section" id="about">
        <div className="about-content">
          <p className="eyebrow">THE AURELIA EXPERIENCE</p>

          <h2>More Than a Residence. A Way of Living.</h2>

          <p>
            Aurelia Residences brings together considered architecture,
            comfortable spaces and contemporary design. Every detail is
            imagined to make daily life feel exceptional.
          </p>

          <a href="#contact" className="text-link">
            Discover Aurelia →
          </a>
        </div>

        <div className="about-statistics">
          <div>
            <strong>08</strong>
            <span>Residential Floors</span>
          </div>

          <div>
            <strong>16</strong>
            <span>Featured Apartments</span>
          </div>

          <div>
            <strong>01</strong>
            <span>Exceptional Address</span>
          </div>
        </div>
      </section>

      {/* BOOKING */}
      <section className="section contact-section" id="contact">
        <div className="section-heading">
          <p className="eyebrow">LET'S CONNECT</p>

          <h2>Experience Aurelia in Person</h2>

          <p>
            Schedule a private viewing and take the first step towards your
            new home.
          </p>
        </div>

        <BookingForm selectedApartment={selectedApartment} />
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="brand">
          AURELIA<span> RESIDENCES</span>
        </a>

        <p>Designed for the life you aspire to.</p>

        <p>© 2026 Aurelia Residences. All rights reserved.</p>
      </footer>
    </main>
  );
}
