import { useState } from "react";
import HomePage from "./HomePage";
import CaptionPage from "./CaptionPage";

function App() {
  const [page, setPage] = useState("home");

  return (
    <>
      {page === "home" ? (
        <HomePage onStart={() => setPage("caption")} />
      ) : (
        <CaptionPage onBack={() => setPage("home")} />
      )}
    </>
  );
}

export default App;