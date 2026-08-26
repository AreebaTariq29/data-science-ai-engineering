import DataScienceHero from "../../components/data-science-ai/DataScienceHero";
import BackToTrack from "../../components/data-science-ai/BackToTrack";

const DataScienceIslamabad = () => {
  return (
    <>
    <BackToTrack />
      <DataScienceHero />

      <section className="ds-introduction">
        <div className="section-container">

          <p className="section-tag">
            PROGRAM OVERVIEW
          </p>

          <h2>Data Science Islamabad</h2>

          <p>
            This program is designed to help learners develop
            practical data science skills using Python, data
            analysis, visualization, statistics, and machine
            learning.
          </p>

        </div>
      </section>

      {/* Certification Alignment */}
<section className="certification-section">
  <div className="section-container">

    <p className="section-tag">
      CERTIFICATION ALIGNMENT
    </p>

    <h2>Certification & Skill Alignment</h2>

    <p className="certification-intro">
      The program develops skills that align with commonly
      recognized data science and analytics competency areas.
    </p>

    <div className="certification-grid">

      <div className="certification-badge">
        <div className="badge-icon">DS</div>

        <h3>Data Science</h3>

        <p>
          Core data science concepts, workflows, and
          practical problem solving.
        </p>
      </div>

      <div className="certification-badge">
        <div className="badge-icon">PY</div>

        <h3>Python</h3>

        <p>
          Python programming skills for data analysis
          and machine learning.
        </p>
      </div>

      <div className="certification-badge">
        <div className="badge-icon">ML</div>

        <h3>Machine Learning</h3>

        <p>
          Fundamentals of supervised and unsupervised
          machine learning.
        </p>
      </div>

      <div className="certification-badge">
        <div className="badge-icon">DA</div>

        <h3>Data Analytics</h3>

        <p>
          Data preparation, analysis, visualization,
          and insight generation.
        </p>
      </div>

    </div>
  </div>
</section>

{/* Tools Taught */}
<section className="tools-section">
  <div className="section-container">

    <p className="section-tag">
      TECHNOLOGIES & TOOLS
    </p>

    <h2>Tools You'll Learn</h2>

    <p className="tools-intro">
      Work with industry-relevant tools and technologies
      commonly used in data analysis, visualization, and
      machine learning workflows.
    </p>

    <div className="tools-grid">

      <div className="tool-card">
        <div className="tool-icon">PY</div>
        <h3>Python</h3>
        <p>
          Programming language used for data analysis,
          automation, and machine learning.
        </p>
      </div>

      <div className="tool-card">
        <div className="tool-icon">NP</div>
        <h3>NumPy</h3>
        <p>
          Work with numerical data, arrays, and
          mathematical operations.
        </p>
      </div>

      <div className="tool-card">
        <div className="tool-icon">PD</div>
        <h3>Pandas</h3>
        <p>
          Clean, transform, analyze, and manipulate
          structured datasets.
        </p>
      </div>

      <div className="tool-card">
        <div className="tool-icon">MP</div>
        <h3>Matplotlib</h3>
        <p>
          Create charts and visualizations to
          communicate data insights.
        </p>
      </div>

      <div className="tool-card">
        <div className="tool-icon">SB</div>
        <h3>Seaborn</h3>
        <p>
          Build informative statistical visualizations
          from datasets.
        </p>
      </div>

      <div className="tool-card">
        <div className="tool-icon">SK</div>
        <h3>Scikit-learn</h3>
        <p>
          Build and evaluate machine learning models
          using Python.
        </p>
      </div>

      <div className="tool-card">
        <div className="tool-icon">SQL</div>
        <h3>SQL</h3>
        <p>
          Query, filter, and work with structured
          data stored in databases.
        </p>
      </div>

      <div className="tool-card">
        <div className="tool-icon">NB</div>
        <h3>Jupyter Notebook</h3>
        <p>
          Experiment with code, data analysis, and
          visualizations interactively.
        </p>
      </div>

    </div>
  </div>
</section>

{/* Student Reviews */}
<section className="reviews-section">
  <div className="section-container">

    <p className="section-tag">
      STUDENT EXPERIENCES
    </p>

    <h2>What Our Students Say</h2>

    <p className="reviews-intro">
      Hear from learners about their experience with the
      Data Science Islamabad program.
    </p>

    <div className="reviews-grid">

      <div className="review-card">
        <div className="review-rating">
          ★★★★★
        </div>

        <p className="review-text">
          "The practical projects helped me understand data
          analysis much better. I especially enjoyed working
          with Python and Pandas."
        </p>

        <div className="review-student">
          <strong>Ayesha Khan</strong>
          <span>Data Science Student</span>
        </div>
      </div>

      <div className="review-card">
        <div className="review-rating">
          ★★★★★
        </div>

        <p className="review-text">
          "The course gave me a strong foundation in Python,
          visualization, and machine learning. The hands-on
          approach made the concepts easier to understand."
        </p>

        <div className="review-student">
          <strong>Hamza Ali</strong>
          <span>Data Science Student</span>
        </div>
      </div>

      <div className="review-card">
        <div className="review-rating">
          ★★★★☆
        </div>

        <p className="review-text">
          "I liked the combination of theory and practical
          exercises. The projects gave me confidence to work
          with real datasets."
        </p>

        <div className="review-student">
          <strong>Fatima Ahmed</strong>
          <span>Data Science Student</span>
        </div>
      </div>

    </div>
  </div>
</section>
    </>
  );
};

export default DataScienceIslamabad;