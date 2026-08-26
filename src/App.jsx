import { BrowserRouter, Routes, Route } from "react-router-dom";

import DataScienceAITrack from "./pages/data-science-ai/DataScienceAITrack";
import PythonForBeginners from "./pages/data-science-ai/PythonForBeginners";
import DataScienceIslamabad from "./pages/data-science-ai/DataScienceIslamabad";
import AIBootcamp from "./pages/data-science-ai/AIBootcamp";

import SubNavigation from "./components/data-science-ai/SubNavigation";
import Breadcrumbs from "./components/data-science-ai/Breadcrumbs";

function App() {
  return (
    <BrowserRouter>

      <SubNavigation />

      <Breadcrumbs />

      <Routes>

        <Route
          path="/data-science-ai"
          element={<DataScienceAITrack />}
        />

        <Route
          path="/data-science-ai/python"
          element={<PythonForBeginners />}
        />

        <Route
          path="/data-science-ai/data-science-islamabad"
          element={<DataScienceIslamabad />}
        />

        <Route
          path="/data-science-ai/ai-bootcamp"
          element={<AIBootcamp />}
        />

        <Route
          path="*"
          element={<DataScienceAITrack />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;