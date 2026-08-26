import { Link } from "react-router-dom";

const BackToTrack = () => {
  return (
    <div className="back-to-track">
      <Link to="/data-science-ai">
        ← Back to Data Science & AI Engineering Track
      </Link>
    </div>
  );
};

export default BackToTrack;