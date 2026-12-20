import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar">

            <Link to="/" className="logo">
                Event<span>Sphere</span>
            </Link>

            <div className="nav-links">

                <Link to="/">
                    Festival
                </Link>

                <Link to="/awards">
                    Awards
                </Link>

                <Link to="/cinema">
                    Cinema
                </Link>

                <Link to="/cricket">
                    Cricket
                </Link>

                <Link to="/winners">
                    Winners
                </Link>

                <Link
                    to="/vote"
                    className="vote-button"
                >
                    People's Choice
                </Link>

            </div>

        </nav>
    );
}

export default Navbar;