import Archive from "./components/Archive";
import TopBar from "./components/TopBar";
import WorldFlight from "./components/WorldFlight";

export default function App() {
  return (
    <div id="top" className="site">
      <a className="skip-link" href="#archive">
        Skip the flight — jump to work &amp; details
      </a>
      <TopBar />
      <main id="main">
        <WorldFlight />
        <Archive />
      </main>
    </div>
  );
}
