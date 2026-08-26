const CourseCard = ({ title, description, duration }) => {
  return (
    <div className="course-card">

      <div className="course-card-content">

        <p className="course-label">
          DATA SCIENCE & AI
        </p>

        <h3>{title}</h3>

        <p className="course-description">
          {description}
        </p>

        <p className="course-duration">
          Duration: {duration}
        </p>

        <button className="course-btn">
          Explore Course
        </button>

      </div>

    </div>
  );
};

export default CourseCard;