import SiteChrome, { useRoute } from "./components/SiteChrome";
import Experience from "./pages/Experience";
import Home from "./pages/Home";
import Research from "./pages/Research";
import Teaching from "./pages/Teaching";

const routes = {
  "/": Home,
  "/research": Research,
  "/experience": Experience,
  "/teaching": Teaching,
};

function Page() {
  const { path, navigate } = useRoute();
  const Match = routes[path];

  if (!Match) {
    return (
      <div className="fade-in not-found">
        <h1>Page not found</h1>
        <p className="lede">That address is not on this site.</p>
        <p>
          <a
            href="/"
            onClick={(event) => {
              event.preventDefault();
              navigate("/");
            }}
          >
            Back home
          </a>
        </p>
      </div>
    );
  }

  return <Match />;
}

export default function App() {
  return (
    <SiteChrome>
      <Page />
    </SiteChrome>
  );
}
