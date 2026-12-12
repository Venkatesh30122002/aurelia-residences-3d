
"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";

type Apartment = {
  id: string;
  floor: number;
  bedrooms: number;
  bathrooms: number;
  area: number;
  balconies: number;
  status: "Available" | "Booked";
};

type FloorApartmentsProps = {
  apartments: Apartment[];
  selectedApartment: string | null;
  onSelectApartment: (id: string) => void;
};

function Furniture({
  position,
  size,
  color,
}: {
  position: [number, number, number];
  size: [number, number, number];
  color: string;
}) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={0.8} />
    </mesh>
  );
}

function Bed({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <Furniture
        position={[0, 0.16, 0]}
        size={[1.15, 0.25, 1.35]}
        color="#d7c5a6"
      />
      <Furniture
        position={[0, 0.32, -0.48]}
        size={[1.1, 0.12, 0.28]}
        color="#f2e9d9"
      />
      <Furniture
        position={[0, 0.43, 0.25]}
        size={[1.1, 0.12, 0.75]}
        color="#9b8062"
      />
    </group>
  );
}

function Sofa({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <Furniture
        position={[0, 0.2, 0]}
        size={[1.5, 0.35, 0.65]}
        color="#607d70"
      />
      <Furniture
        position={[0, 0.52, -0.25]}
        size={[1.5, 0.5, 0.18]}
        color="#78988a"
      />
      <Furniture
        position={[-0.65, 0.4, 0]}
        size={[0.18, 0.4, 0.65]}
        color="#78988a"
      />
      <Furniture
        position={[0.65, 0.4, 0]}
        size={[0.18, 0.4, 0.65]}
        color="#78988a"
      />
    </group>
  );
}

function Kitchen({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <Furniture
        position={[0, 0.25, 0]}
        size={[1.3, 0.5, 0.65]}
        color="#8b755d"
      />
      <Furniture
        position={[0, 0.53, 0]}
        size={[1.35, 0.08, 0.7]}
        color="#e5e0d4"
      />
      <Furniture
        position={[-0.35, 0.59, 0]}
        size={[0.35, 0.025, 0.3]}
        color="#343b37"
      />
    </group>
  );
}

function DiningTable({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <Furniture
        position={[0, 0.35, 0]}
        size={[0.9, 0.12, 0.65]}
        color="#98744e"
      />
      {[
        [-0.3, -0.23],
        [0.3, -0.23],
        [-0.3, 0.23],
        [0.3, 0.23],
      ].map(([x, z], index) => (
        <Furniture
          key={index}
          position={[x, 0.17, z]}
          size={[0.12, 0.3, 0.12]}
          color="#765a3e"
        />
      ))}
    </group>
  );
}

function Wall({
  position,
  size,
  color = "#e9e3d8",
}: {
  position: [number, number, number];
  size: [number, number, number];
  color?: string;
}) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={0.8} />
    </mesh>
  );
}

function ApartmentModel({
  apartment,
  position,
  selected,
  onSelect,
}: {
  apartment: Apartment;
  position: [number, number, number];
  selected: boolean;
  onSelect: () => void;
}) {
  const available = apartment.status === "Available";
  const accent = selected ? "#d7ad62" : available ? "#b9a47c" : "#777b77";

  return (
    <group
      position={position}
      onClick={(event) => {
        event.stopPropagation();
        if (available) onSelect();
      }}
    >
      {/* Apartment floor base */}
      <mesh
        position={[0, 0, 0]}
        receiveShadow
      >
        <boxGeometry args={[4.3, 0.18, 3.4]} />
        <meshStandardMaterial
          color={selected ? "#e0c38c" : "#e6e0d3"}
          roughness={0.85}
        />
      </mesh>

      {/* Room floor surfaces */}
      <mesh position={[-1.05, 0.105, -0.85]}>
        <boxGeometry args={[2.1, 0.025, 1.65]} />
        <meshStandardMaterial color="#c4b49a" />
      </mesh>

      <mesh position={[1.05, 0.105, -0.85]}>
        <boxGeometry args={[2.1, 0.025, 1.65]} />
        <meshStandardMaterial color="#b5c4b4" />
      </mesh>

      <mesh position={[-1.05, 0.105, 0.85]}>
        <boxGeometry args={[2.1, 0.025, 1.65]} />
        <meshStandardMaterial color="#b8a58e" />
      </mesh>

      <mesh position={[1.05, 0.105, 0.85]}>
        <boxGeometry args={[2.1, 0.025, 1.65]} />
        <meshStandardMaterial color="#c5b6a1" />
      </mesh>

      {/* External walls */}
      <Wall position={[0, 0.55, -1.65]} size={[4.3, 0.9, 0.12]} />
      <Wall position={[-2.1, 0.55, 0]} size={[0.12, 0.9, 3.3]} />
      <Wall position={[2.1, 0.55, 0]} size={[0.12, 0.9, 3.3]} />

      {/* Front walls - open cutaway entrance */}
      <Wall position={[-1.35, 0.55, 1.65]} size={[1.6, 0.9, 0.12]} />
      <Wall position={[1.35, 0.55, 1.65]} size={[1.6, 0.9, 0.12]} />

      {/* Interior partitions */}
      <Wall position={[0, 0.38, -0.65]} size={[0.1, 0.55, 1.9]} color="#d2c6b2" />
      <Wall position={[-1.05, 0.38, 0.15]} size={[2.1, 0.55, 0.1]} color="#d2c6b2" />
      <Wall position={[1.05, 0.38, 0.25]} size={[2.1, 0.55, 0.1]} color="#d2c6b2" />

      {/* Bedroom furniture */}
      <Bed position={[-1.05, 0.1, -1.0]} />

      {apartment.bedrooms >= 2 && (
        <Bed position={[1.05, 0.1, -1.0]} />
      )}

      {apartment.bedrooms >= 3 && (
        <Bed position={[1.05, 0.1, 0.9]} />
      )}

      {/* Living room */}
      <Sofa position={[-1.05, 0.1, 0.95]} />

      {/* Kitchen and dining */}
      <Kitchen position={[1.05, 0.1, 0.9]} />
      <DiningTable position={[-0.1, 0.1, 0.15]} />

      {/* Balcony */}
      <mesh position={[0, 0.12, 1.9]}>
        <boxGeometry args={[2.2, 0.08, 0.5]} />
        <meshStandardMaterial color="#6d9680" />
      </mesh>

      {/* Balcony railing */}
      <Wall
        position={[0, 0.45, 2.15]}
        size={[2.2, 0.55, 0.06]}
        color="#b8a47d"
      />

      {/* Selection border */}
      <mesh position={[0, 0.11, 0]}>
        <boxGeometry args={[4.4, 0.025, 3.5]} />
        <meshBasicMaterial
          color={selected ? "#e5bd70" : accent}
          wireframe
        />
      </mesh>

      {/* Apartment number marker */}
      <group position={[0, 1.15, 0]}>
        <mesh>
          <boxGeometry args={[1.0, 0.24, 0.08]} />
          <meshStandardMaterial color={selected ? "#b58b49" : "#263c34"} />
        </mesh>
      </group>
    </group>
  );
}

function Scene({
  apartments,
  selectedApartment,
  onSelectApartment,
}: FloorApartmentsProps) {
  return (
    <>
      <color attach="background" args={["#172722"]} />

      <ambientLight intensity={1.6} />

      <directionalLight
        position={[6, 10, 7]}
        intensity={2.5}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      <directionalLight
        position={[-5, 5, -5]}
        intensity={0.8}
      />

      {/* Ground */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.3, 0]}
        receiveShadow
      >
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#172722" />
      </mesh>

      {apartments.map((apartment, index) => {
        const columns = 2;
        const spacingX = 5.2;
        const spacingZ = 4.7;

        const x = (index % columns) * spacingX - 2.6;
        const z = Math.floor(index / columns) * spacingZ;

        return (
          <ApartmentModel
            key={apartment.id}
            apartment={apartment}
            position={[x, 0, z]}
            selected={selectedApartment === apartment.id}
            onSelect={() => onSelectApartment(apartment.id)}
          />
        );
      })}

      <OrbitControls
        makeDefault
        enablePan={true}
        enableZoom={true}
        minDistance={5}
        maxDistance={18}
        minPolarAngle={0.25}
        maxPolarAngle={Math.PI / 2.05}
        target={[0, 0, 0]}
      />
    </>
  );
}

export default function FloorApartments(props: FloorApartmentsProps) {
  if (props.apartments.length === 0) {
    return (
      <div className="floor-empty">
        No apartments are currently listed on this floor.
      </div>
    );
  }

  return (
    <div className="floor-3d-view">
      <Canvas
        shadows
        camera={{
          position: [9, 8, 11],
          fov: 42,
        }}
      >
        <Suspense fallback={null}>
          <Scene {...props} />
          <Environment preset="city" />
        </Suspense>
      </Canvas>

      <p className="floor-3d-hint">
        Select an available apartment · Drag to rotate · Scroll to zoom
      </p>
    </div>
  );
}
