import { useState } from "react";
import AIBootcampHero from "../../components/data-science-ai/AIBootcampHero";
import BackToTrack from "../../components/data-science-ai/BackToTrack";

const AIBootcamp = () => {
  const [participants, setParticipants] = useState(10);
  const [packageType, setPackageType] = useState("standard");

  const packagePrices = {
    standard: 15000,
    professional: 22000,
    enterprise: 30000,
  };

  const pricePerParticipant = packagePrices[packageType];
  const totalPrice = participants * pricePerParticipant;

  return (
    <>
    <BackToTrack />
      <AIBootcampHero />

      <section className="ai-introduction">
        <div className="section-container">

          <p className="section-tag">
            BOOTCAMP OVERVIEW
          </p>

          <h2>AI Bootcamp</h2>

          <p>
            The AI Bootcamp is designed for learners who want
            practical experience in Artificial Intelligence,
            Machine Learning, and intelligent application
            development.
          </p>

        </div>
      </section>

      {/* Corporate Package Calculator */}
      <section className="corporate-calculator">
        <div className="section-container">

          <p className="section-tag">
            FOR ORGANIZATIONS
          </p>

          <h2>Corporate Package Calculator</h2>

          <p className="calculator-intro">
            Build a customized AI training package for your
            organization based on the number of participants
            and selected package.
          </p>

          <div className="calculator-box">

            <div className="calculator-form">

              <label htmlFor="participants">
                Number of Participants
              </label>

              <input
                id="participants"
                type="number"
                min="1"
                value={participants}
                onChange={(e) =>
                  setParticipants(Number(e.target.value))
                }
              />

              <label htmlFor="package">
                Select Package
              </label>

              <select
                id="package"
                value={packageType}
                onChange={(e) =>
                  setPackageType(e.target.value)
                }
              >
                <option value="standard">
                  Standard Package
                </option>

                <option value="professional">
                  Professional Package
                </option>

                <option value="enterprise">
                  Enterprise Package
                </option>
              </select>

            </div>

            <div className="calculator-result">

              <p>Estimated Cost</p>

              <h3>
                PKR {totalPrice.toLocaleString()}
              </h3>

              <span>
                {participants} participant
                {participants !== 1 ? "s" : ""} × PKR{" "}
                {pricePerParticipant.toLocaleString()}
              </span>

            </div>

          </div>

        </div>
      </section>

      {/* Custom Call To Action */}
<section className="ai-cta">
  <div className="ai-cta-content">

    <p className="section-tag">
      START YOUR AI JOURNEY
    </p>

    <h2>
      Ready to Build the Future with AI?
    </h2>

    <p>
      Join our AI Bootcamp and develop practical skills
      through hands-on projects, real-world challenges,
      and collaborative learning.
    </p>

    <div className="ai-cta-actions">
      <button className="ai-cta-primary">
        Join AI Bootcamp
      </button>

      <button className="ai-cta-secondary">
        Contact Us
      </button>
    </div>

  </div>
</section>
    </>
  );
};

export default AIBootcamp;