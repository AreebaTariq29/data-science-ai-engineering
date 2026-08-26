import { Link, useLocation } from "react-router-dom";

const Breadcrumbs = () => {
  const location = useLocation();

  const breadcrumbNames = {
    "/data-science-ai": "Data Science & AI Track",
    "/data-science-ai/python": "Python for Beginners",
    "/data-science-ai/data-science-islamabad":
      "Data Science Islamabad",
    "/data-science-ai/ai-bootcamp": "AI Bootcamp",
  };

  const currentPage =
    breadcrumbNames[location.pathname] || "Page";

  const isMainTrack =
    location.pathname === "/data-science-ai";

  return (
    <div className="breadcrumbs">
      <Link to="/">Home</Link>

      <span>/</span>

      <Link to="/data-science-ai">
        Data Science & AI Track
      </Link>

      {!isMainTrack && (
        <>
          <span>/</span>
          <span>{currentPage}</span>
        </>
      )}
    </div>
  );
};

export default Breadcrumbs;