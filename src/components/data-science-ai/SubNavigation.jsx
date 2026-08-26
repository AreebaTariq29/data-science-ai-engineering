import { NavLink } from "react-router-dom";

const SubNavigation = () => {
  return (
    <nav className="sub-navigation">
      <div className="sub-navigation-container">

        <NavLink
          to="/data-science-ai"
          className="track-link"
        >
          Data Science & AI Track
        </NavLink>

        <div className="course-links">

          <NavLink to="/data-science-ai/python">
            Python for Beginners
          </NavLink>

          <NavLink to="/data-science-ai/data-science-islamabad">
            Data Science Islamabad
          </NavLink>

          <NavLink to="/data-science-ai/ai-bootcamp">
            AI Bootcamp
          </NavLink>

        </div>

      </div>
    </nav>
  );
};

export default SubNavigation;