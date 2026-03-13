import "./NavBar.css";
const NavBar = ({onOpenPopup}) => {
  return (
<div className="Nav">
<div className="text">
        <h3>Your Name</h3>
        <p>Home</p>
        <p>About</p>
          </div>
          <button onClick={onOpenPopup}>sign in</button>
    </div>
  );
};
export default NavBar;
