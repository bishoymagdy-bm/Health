import { Routes, Route } from "react-router-dom";
import Home from "./component/Login/Login";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
    </Routes>
  );
}