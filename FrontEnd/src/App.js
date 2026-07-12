/**
 * ============================================================================
 *  src/App.js
 * ============================================================================
 *  The root React component. It stays intentionally tiny: its only real
 *  responsibility is to render <AllRoutes />, which is where every page
 *  (login screens, dashboards, etc) is actually wired up to a URL - see
 *  src/Routes/AllRoutes.jsx.
 * ============================================================================
 */

import "./App.css";
import AllRoutes from "./Routes/AllRoutes";

function App() {
  return (
    <>
      <AllRoutes />
    </>
  );
}

export default App;
