import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:5000";

function Cinema() {
    useEffect(() => {

    axios
        .get(`${API}/api/movies`)
        .then((response) => {
            console.log("MOVIES:", response.data);
            setMovies(response.data);
        })
        .catch((error) => {
            console.error(error);
        })
        .finally(() => {
            setLoading(false);
        });

}, []);

    const [movies, setMovies] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        axios
            .get(`${API}/api/movies`)
            .then((response) => {
                setMovies(response.data);
            })
            .catch((error) => {
                console.error(error);
            })
            .finally(() => {
                setLoading(false);
            });

    }, []);


    const filteredMovies = movies.filter((movie) => {

        const text = `
            ${movie.TITLE}
            ${movie.INDUSTRY_NAME}
            ${movie.LANGUAGE}
            ${movie.RELEASE_YEAR}
        `.toLowerCase();

        return text.includes(search.toLowerCase());

    });


    if (loading) {
        return (
            <div className="loading">
                Loading cinema...
            </div>
        );
    }


    return (
        <main className="detail-page">

            <div className="eyebrow">
                EVENTSPHERE CINEMA
            </div>

            <h1>
                Cinema
            </h1>

            <p className="detail-description">
                Explore movies, industries and cinema information.
            </p>


            {/* SEARCH */}

            <div className="search-box">

                <input
                    type="text"
                    placeholder="Search movies, industries or years..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>


            {/* RESULTS */}

            <div className="movie-grid">

                {filteredMovies.map((movie, index) => (

                    <Link
                        key={movie.MOVIE_ID}
                        to={`/movie/${movie.MOVIE_ID}`}
                        className="movie-card"
                    >

                        <div className="movie-number">
                            {String(index + 1).padStart(2, "0")}
                        </div>

                        <div>

                            <h3>
                                {movie.TITLE}
                            </h3>

                            <p>
                                {movie.INDUSTRY_NAME}
                            </p>

                            <span>
                                {movie.RELEASE_YEAR}
                            </span>

                        </div>

                    </Link>

                ))}

            </div>


            {filteredMovies.length === 0 && (
                <div className="loading">
                    No movies found.
                </div>
            )}

        </main>
    );
}

export default Cinema;