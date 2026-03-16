import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./components/Landing";
import Cities from "./components/Cities";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Landing />} />
        <Route path="/cities" element={<Cities />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;