
"use client";

import {
  Suspense,
  useEffect,
  useRef,
  useState,
} from "react";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, useTexture } from "@react-three/drei";
import * as THREE from "three";

const rooms = [
  {
    id: "living",
    name: "Living Room",
    image: "/panoramas/living-room.jpg",
    description:
      "Explore the spacious and elegant living room at Aurelia Residences.",
  },
  {
    id: "kitchen",
    name: "Kitchen",
    image: "/panoramas/kitchen.jpg",
    description:
      "Discover the modern kitchen and premium interior finishes.",
  },
];

type Room = (typeof rooms)[number];
type ViewMode = "360" | "photo";

function Panorama({ image }: { image: string }) {
  const texture = useTexture(image);

  useEffect(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.needsUpdate = true;
  }, [texture]);

  return (
    <mesh>
      <sphereGeometry args={[500, 64, 40]} />
      <meshBasicMaterial
        map={texture}
        side={THREE.BackSide}
      />
    </mesh>
  );
}

export default function VirtualTour() {
  const [activeRoom, setActiveRoom] = useState<Room>(rooms[0]);
  const [viewMode, setViewMode] = useState<ViewMode>("360");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [imageError, setImageError] = useState(false);

  const viewerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleFullscreenChange() {
      setIsFullscreen(Boolean(document.fullscreenElement));
    }

    document.addEventListener(
      "fullscreenchange",
      handleFullscreenChange
    );

    return () => {
      document.removeEventListener(
        "fullscreenchange",
        handleFullscreenChange
      );
    };
  }, []);

  useEffect(() => {
    setImageError(false);
  }, [activeRoom, viewMode]);

  async function toggleFullscreen() {
    const viewer = viewerRef.current;

    if (!viewer) return;

    try {
      if (!document.fullscreenElement) {
        await viewer.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (error) {
      console.error("Fullscreen error:", error);
    }
  }

  function changeRoom(room: Room) {
    if (room.id === activeRoom.id) return;
    setActiveRoom(room);
  }

  return (
    <section id="virtual-tour" className="virtual-tour-section">
      <div className="virtual-tour-container">

        <div className="tour-heading">
          <p className="tour-eyebrow">EXPLORE YOUR HOME</p>

          <h2>360° Virtual Experience</h2>

          <p>
            Discover every corner of your future home.
            Explore the interiors before your visit.
          </p>
        </div>

        <div className="tour-controls" aria-label="Choose a room">
          {rooms.map((room) => (
            <button
              key={room.id}
              type="button"
              onClick={() => changeRoom(room)}
              className={`tour-button ${
                activeRoom.id === room.id ? "selected" : ""
              }`}
              aria-pressed={activeRoom.id === room.id}
            >
              {room.name}
            </button>
          ))}
        </div>

        <div
          className="tour-controls view-mode-controls"
          aria-label="Choose viewing mode"
        >
          <button
            type="button"
            onClick={() => setViewMode("360")}
            className={`tour-button ${
              viewMode === "360" ? "selected" : ""
            }`}
            aria-pressed={viewMode === "360"}
          >
            ◎ 360° Explore
          </button>

          <button
            type="button"
            onClick={() => setViewMode("photo")}
            className={`tour-button ${
              viewMode === "photo" ? "selected" : ""
            }`}
            aria-pressed={viewMode === "photo"}
          >
            ▣ View Full Photo
          </button>
        </div>

        <div
          ref={viewerRef}
          className={`tour-viewer ${
            isFullscreen ? "fullscreen-viewer" : ""
          }`}
        >
          <div
            key={`${activeRoom.id}-${viewMode}`}
            className="room-transition"
          >
            {imageError ? (
              <div className="tour-error" role="alert">
                <h3>Unable to load this room image</h3>
                <p>
                  Check that {activeRoom.image} exists inside
                  your frontend public folder.
                </p>
              </div>
            ) : viewMode === "360" ? (
              <Canvas
                camera={{
                  position: [0, 0, 0.1],
                  fov: 75,
                }}
                dpr={[1, 1.5]}
                gl={{ antialias: true }}
              >
                <Suspense fallback={null}>
                  <Panorama image={activeRoom.image} />
                </Suspense>

                <OrbitControls
                  makeDefault
                  enableZoom={false}
                  enablePan={false}
                  rotateSpeed={-0.35}
                  minPolarAngle={0.1}
                  maxPolarAngle={Math.PI - 0.1}
                  enableDamping
                  dampingFactor={0.06}
                  touches={{
                    ONE: THREE.TOUCH.ROTATE,
                    TWO: THREE.TOUCH.DOLLY_ROTATE,
                  }}
                />
              </Canvas>
            ) : (
              <img
                src={activeRoom.image}
                alt={`${activeRoom.name} interior`}
                className="full-panorama-image"
                onError={() => setImageError(true)}
              />
            )}
          </div>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="fullscreen-button"
            aria-label={
              isFullscreen ? "Exit fullscreen" : "Open fullscreen"
            }
          >
            {isFullscreen ? "✕ Exit Fullscreen" : "⛶ Fullscreen"}
          </button>

          <div className="viewer-room-label">
            {activeRoom.name}
          </div>
        </div>

        <div className="tour-information">
          <h3>{activeRoom.name}</h3>

          <p>{activeRoom.description}</p>

          <p className="tour-instruction">
            {viewMode === "360"
              ? "Desktop: click and drag to look around. Mobile: swipe with one finger to explore the room."
              : "Viewing the complete room photograph."}
          </p>
        </div>

      </div>

      <style jsx>{`
        .virtual-tour-section {
          background: #101b1b;
          color: #f4f0e8;
          padding: 90px 6%;
          scroll-margin-top: 90px;
        }

        .virtual-tour-container {
          max-width: 1200px;
          margin: 0 auto;
          width: 100%;
        }

        .tour-heading {
          margin-bottom: 30px;
        }

        .tour-eyebrow {
          color: #c9a96e;
          letter-spacing: 4px;
          font-size: 13px;
          font-weight: 600;
        }

        .tour-heading h2 {
          font-size: clamp(2rem, 5vw, 3.5rem);
          margin: 12px 0;
        }

        .tour-heading > p:last-child {
          color: #c5c5c5;
          line-height: 1.7;
        }

        .tour-controls {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          margin-bottom: 16px;
        }

        .tour-button {
          padding: 12px 22px;
          border: 1px solid #c9a96e;
          border-radius: 5px;
          background: transparent;
          color: #f4f0e8;
          cursor: pointer;
          font-size: 14px;
          transition: all 0.25s ease;
        }

        .tour-button:hover,
        .tour-button.selected {
          background: #c9a96e;
          color: #101b1b;
        }

        .tour-button:focus-visible,
        .fullscreen-button:focus-visible {
          outline: 2px solid white;
          outline-offset: 3px;
        }

        .tour-viewer {
          position: relative;
          width: 100%;
          height: min(65vh, 600px);
          min-height: 350px;
          overflow: hidden;
          border: 1px solid #c9a96e;
          border-radius: 12px;
          background: #172323;
        }

        .tour-viewer:fullscreen {
          width: 100%;
          height: 100%;
          min-height: 0;
          border: none;
          border-radius: 0;
          background: #101b1b;
        }

        .fullscreen-viewer {
          border: none;
          border-radius: 0;
        }

        .room-transition {
          width: 100%;
          height: 100%;
          animation: roomFadeIn 0.6s ease-in-out;
        }

        .room-transition canvas,
        .full-panorama-image {
          display: block;
          width: 100%;
          height: 100%;
        }

        .room-transition canvas {
          touch-action: pan-y;
        }

        .full-panorama-image {
          object-fit: contain;
          background: #101b1b;
        }

        .fullscreen-button {
          position: absolute;
          top: 18px;
          right: 18px;
          z-index: 10;
          padding: 12px 18px;
          border: none;
          border-radius: 6px;
          background: #c9a96e;
          color: #101b1b;
          cursor: pointer;
          font-weight: 600;
        }

        .viewer-room-label {
          position: absolute;
          bottom: 18px;
          left: 18px;
          z-index: 5;
          padding: 10px 16px;
          background: rgba(16, 27, 27, 0.8);
          color: #f4f0e8;
          border: 1px solid #c9a96e;
          border-radius: 5px;
          pointer-events: none;
        }

        .tour-information {
          margin-top: 22px;
        }

        .tour-information h3 {
          font-size: 24px;
          margin-bottom: 10px;
        }

        .tour-information p {
          color: #c5c5c5;
          line-height: 1.7;
        }

        .tour-information .tour-instruction {
          color: #c9a96e;
          font-size: 13px;
          margin-top: 12px;
        }

        .tour-error {
          display: flex;
          width: 100%;
          height: 100%;
          min-height: 300px;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          padding: 24px;
          text-align: center;
          color: #f4f0e8;
        }

        .tour-error p {
          color: #c5c5c5;
        }

        @keyframes roomFadeIn {
          from {
            opacity: 0;
            transform: scale(0.985);
          }

          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @media (max-width: 768px) {
          .virtual-tour-section {
            padding: 60px 5%;
          }

          .tour-viewer {
            height: 55vh;
            min-height: 300px;
          }

          .tour-button {
            padding: 10px 15px;
            font-size: 13px;
          }

          .fullscreen-button {
            top: 12px;
            right: 12px;
            padding: 10px 12px;
            font-size: 12px;
          }

          .viewer-room-label {
            bottom: 12px;
            left: 12px;
            font-size: 12px;
          }
        }

        @media (max-width: 480px) {
          .virtual-tour-section {
            padding: 55px 18px;
          }

          .tour-heading h2 {
            font-size: 30px;
          }

          .tour-controls {
            gap: 8px;
          }

          .tour-button {
            padding: 10px 12px;
            font-size: 12px;
          }

          .tour-viewer {
            height: 380px;
            min-height: 280px;
            border-radius: 8px;
          }

          .tour-information h3 {
            font-size: 21px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .room-transition {
            animation: none;
          }

          .tour-button {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}
