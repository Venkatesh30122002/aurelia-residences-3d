
"use client";

type ApartmentFloorPlanProps = {
  apartmentId: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  balconies: number;
};

export default function ApartmentFloorPlan({
  apartmentId,
  bedrooms,
  bathrooms,
  area,
  balconies,
}: ApartmentFloorPlanProps) {
  return (
    <section className="section floor-plan-section" id="floor-plan">
      <div className="section-heading">
        <p className="eyebrow">YOUR FUTURE HOME</p>
        <h2>Apartment {apartmentId}</h2>
        <p>
          Discover the thoughtfully designed layout of your selected
          residence.
        </p>
      </div>

      <div className="floor-plan-layout">
        <div className="architectural-plan">
          <div className="plan-label">AURELIA RESIDENCES</div>

          <div className="plan-grid">
            <div className="plan-room plan-bedroom bedroom-one">
              <span>Bedroom 01</span>
              <small>Master Suite</small>
              <div className="plan-bed">
                <div className="plan-pillow" />
              </div>
            </div>

            {bedrooms >= 2 && (
              <div className="plan-room plan-bedroom bedroom-two">
                <span>Bedroom 02</span>
                <div className="plan-bed">
                  <div className="plan-pillow" />
                </div>
              </div>
            )}

            {bedrooms >= 3 && (
              <div className="plan-room plan-bedroom bedroom-three">
                <span>Bedroom 03</span>
                <div className="plan-bed">
                  <div className="plan-pillow" />
                </div>
              </div>
            )}

            <div className="plan-room plan-living">
              <span>Living Room</span>
              <div className="plan-sofa">
                <div />
                <div />
                <div />
              </div>
              <div className="plan-table" />
            </div>

            <div className="plan-room plan-kitchen">
              <span>Kitchen</span>
              <div className="plan-counter" />
              <div className="plan-stove" />
            </div>

            {Array.from({ length: bathrooms }, (_, index) => (
              <div className="plan-room plan-bathroom" key={index}>
                <span>Bathroom {index + 1}</span>
                <div className="plan-bath">
                  <div />
                </div>
              </div>
            ))}

            {Array.from({ length: balconies }, (_, index) => (
              <div className="plan-room plan-balcony" key={index}>
                <span>Balcony {index + 1}</span>
                <div className="plan-plant">✦</div>
              </div>
            ))}

            <div className="plan-room plan-dining">
              <span>Dining Area</span>
              <div className="plan-dining-table" />
            </div>
          </div>

          <div className="plan-footer">
            <span>FLOOR PLAN · {apartmentId}</span>
            <span>{area.toLocaleString("en-IN")} SQ.FT.</span>
          </div>
        </div>

        <aside className="floor-plan-details">
          <p className="eyebrow">RESIDENCE DETAILS</p>
          <h3>Designed Around You</h3>

          <p>
            A carefully planned residence combining functional spaces
            with contemporary elegance.
          </p>

          <div className="plan-stat">
            <span>Bedrooms</span>
            <strong>{bedrooms}</strong>
          </div>

          <div className="plan-stat">
            <span>Bathrooms</span>
            <strong>{bathrooms}</strong>
          </div>

          <div className="plan-stat">
            <span>Balconies</span>
            <strong>{balconies}</strong>
          </div>

          <div className="plan-stat">
            <span>Built-up Area</span>
            <strong>{area.toLocaleString("en-IN")} sq.ft.</strong>
          </div>

          <a href="#contact" className="primary-button">
            Book This Residence
          </a>
        </aside>
      </div>
    </section>
  );
}
