
const Header = () => {
  return (
    <header className="main-header">
        <div className="logo">
            <h1>Travel</h1>
            {/* <a href="index.html">
                <img src="img/logo.png" alt="SpaceX" />
            </a> */}
        </div>
        <nav className="desktop-main-menu">
            <ul>
                <li><a href="falcon9.html">Home</a></li>
                <li><a href="falcon-heavy.html">About</a></li>
                <li><a href="dragon.html">Activities</a></li>
                <li><a href="#">Destinations</a></li>
                <li><a href="#">Packages</a></li>
                {/* <li><a href="#">Rideshare</a></li>
                <li><a href="#">Starlink</a></li>
                <li><a href="#">Shop</a></li> */}
            </ul>
        </nav>
    </header>
  )
}

export default Header