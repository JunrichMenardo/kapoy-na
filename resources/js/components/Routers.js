import React, { useState } from "react";
import ReactDOM from "react-dom";
import Navbar from "./Navbar";
import Home from "./Home";
import About from "./About.us";
import Contact from "./Contact.us";
import Login from "./login";
import Signup from "./signup";

function Router() {
  // derive initial page from the URL hash (e.g., #home). default to 'login'.
  const initialFromHash = () => {
    try {
      const hash = (window.location.hash || "").replace(/^#/, "");
      if (hash) return hash;
      // fallback: try to derive from pathname (e.g., /#home or /home)
      const path = (window.location.pathname || "").replace(/^\//, "").split('/')[0];
      return path || "login";
    } catch (e) {
      return "login";
    }
  };

  const [page, setPage] = useState(initialFromHash);

  // keep state in sync if the user navigates back/forward or loads a URL with a hash
  React.useEffect(() => {
    const onHashChange = () => {
      const hash = (window.location.hash || "").replace(/^#/, "");
      if (hash) return setPage(hash);
      const path = (window.location.pathname || "").replace(/^\//, "").split('/')[0];
      setPage(path || "login");
    };

    const onPopState = () => onHashChange();

    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("popstate", onPopState);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("popstate", onPopState);
    };
  }, []);

  return (
    <>
      <Navbar setPage={setPage} />
      {page === "home" && <Home />}
      {page === "about" && <About />}
      {page === "contact" && <Contact />}
      {page === "login" && <Login />}
      {page === "signup" && <Signup />}
    </>
  );
}

export default Router;

ReactDOM.render(<Router />, document.getElementById("app"));