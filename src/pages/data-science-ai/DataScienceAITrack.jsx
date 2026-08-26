import HeroSection from "../../components/data-science-ai/HeroSection";
import CourseCard from "../../components/data-science-ai/CourseCard";
import EnrollmentForm from "../../components/data-science-ai/EnrollmentForm";

const DataScienceAITrack = () => {
  return (
    <>
      {/* Hero Section */}
      <HeroSection />

      {/* Track Overview */}
      <section className="track-overview">
        <div className="section-container">
          <p className="section-tag">
            DATA SCIENCE & AI ENGINEERING
          </p>

          <h2>Track Overview</h2>

          <p className="overview-text">
            The Data Science and AI Engineering track is designed
            to help learners build strong foundations in Python,
            data analysis, machine learning, artificial intelligence,
            and real-world problem solving.
          </p>

          <p className="overview-text">
            Through practical projects and hands-on learning,
            students develop the technical skills needed to work
            with data and build intelligent applications.
          </p>
        </div>
      </section>

      {/* Target Skills */}
<section className="target-skills">
  <div className="section-container">

    <p className="section-tag">
      WHAT YOU WILL LEARN
    </p>

    <h2>Target Skills</h2>

    <div className="skills-grid">

      <div className="skill-card">
        <h3>Python Programming</h3>
        <p>
          Learn Python fundamentals, functions, data structures,
          and object-oriented programming.
        </p>
      </div>

      <div className="skill-card">
        <h3>Data Analysis</h3>
        <p>
          Work with datasets, analyze information, and extract
          meaningful insights from data.
        </p>
      </div>

      <div className="skill-card">
        <h3>Data Visualization</h3>
        <p>
          Create meaningful charts and visualizations to
          communicate data-driven insights.
        </p>
      </div>

      <div className="skill-card">
        <h3>Machine Learning</h3>
        <p>
          Understand machine learning concepts and build
          predictive models using real-world data.
        </p>
      </div>

      <div className="skill-card">
        <h3>Artificial Intelligence</h3>
        <p>
          Explore AI concepts and learn how intelligent
          systems solve real-world problems.
        </p>
      </div>

      <div className="skill-card">
        <h3>Problem Solving</h3>
        <p>
          Develop analytical and logical thinking skills
          through practical projects and challenges.
        </p>
      </div>

    </div>
  </div>
</section>

{/* Courses */}
<section className="courses-section">
  <div className="section-container">

    <p className="section-tag">
      OUR PROGRAMS
    </p>

    <h2>Explore Our Courses</h2>

    <p className="courses-intro">
      Choose a learning path and develop practical skills
      for your career in Data Science and Artificial Intelligence.
    </p>

    <div className="courses-grid">

      <CourseCard
        title="Python for Beginners"
        description="Build a strong foundation in Python programming and learn the fundamentals needed for Data Science."
        duration="8 Weeks"
      />

      <CourseCard
        title="Data Science Islamabad"
        description="Learn data analysis, visualization, statistics, and machine learning through practical projects."
        duration="12 Weeks"
      />

      <CourseCard
        title="AI Bootcamp"
        description="Explore Artificial Intelligence and Machine Learning while building real-world intelligent applications."
        duration="10 Weeks"
      />

    </div>

  </div>
</section>
<EnrollmentForm />
    </>
  );
};

export default DataScienceAITrack;