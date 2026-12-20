import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Awards from "./pages/Awards";
import DayDetails from "./pages/DayDetails";
import AwardDetails from "./pages/AwardDetails";
import NomineeDetails from "./pages/NomineeDetails";
import Cinema from "./pages/Cinema";
import MovieDetails from "./pages/MovieDetails";
import Cricket from "./pages/Cricket";
import PlayerDetails from "./pages/PlayerDetails";
import Winners from "./pages/Winners";
import Voting from "./pages/Voting";

import "./App.css";


function Navbar() {
    return (
        <nav className="navbar">

            <Link to="/" className="logo">
                Event<span>Sphere</span>
            </Link>

            <div className="nav-links">

                <Link to="/">Festival</Link>

                <Link to="/awards">Awards</Link>

                <Link to="/cinema">Cinema</Link>

                <Link to="/cricket">Cricket</Link>

                <Link to="/winners">Winners</Link>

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


function App() {

    return (
        <BrowserRouter>

            <Navbar />

            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/awards" element={<Awards />} />

                <Route
                    path="/day/:id"
                    element={<DayDetails />}
                />

                <Route
                    path="/award/:id"
                    element={<AwardDetails />}
                />

                <Route
                    path="/nominee/:id"
                    element={<NomineeDetails />}
                />

                <Route
                    path="/cinema"
                    element={<Cinema />}
                />

                <Route
                    path="/movie/:id"
                    element={<MovieDetails />}
                />

                <Route
                    path="/cricket"
                    element={<Cricket />}
                />

                <Route
                    path="/player/:id"
                    element={<PlayerDetails />}
                />

                <Route
                    path="/winners"
                    element={<Winners />}
                />

                <Route
                    path="/vote"
                    element={<Voting />}
                />

            </Routes>

        </BrowserRouter>
    );
}

export default App;