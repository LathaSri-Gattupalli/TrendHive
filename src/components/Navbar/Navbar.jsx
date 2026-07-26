import TopStrip from "./TopStrip";
import MainNavbar from "./MainNavbar";
import CategoryNavbar from "./CategoryNavbar";
function Navbar() {
  return (
    <>
    <div className="app">
      <TopStrip />
      <MainNavbar />
      <CategoryNavbar />
      </div>
    </>
  );
}

export default Navbar;