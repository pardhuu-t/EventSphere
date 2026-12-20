import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:5000";

function MovieDetails() {

    const { id } = useParams();

    const [movie, setMovie] = useState(null);
    const [credits, setCredits] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const loadData = async () => {

            try {

                const [movieRes, creditsRes] =
                    await Promise.all([
                        axios.get(`${API}/api/movie/${id}`),
                        axios.get(`${API}/api/movie/${id}/credits`)
                    ]);

                setMovie(movieRes.data);
                setCredits(creditsRes.data);

            } catch (error) {

                console.error(error);

            } finally {

                setLoading(false);

            }
        };

        loadData();

    }, [id]);


    if (loading) {
        return (
            <div className="loading">
                Loading movie...
            </div>
        );
    }


    if (!movie) {
        return (
            <main className="detail-page">
                <h1>Movie Not Found</h1>
            </main>
        );
    }


    return (
        <main className="detail-page">

            <div className="eyebrow">
                {movie.INDUSTRY_NAME}
            </div>

            <h1>
                {movie.TITLE}
            </h1>

            <p className="detail-description">
                {movie.RELEASE_YEAR}
                {" · "}
                {movie.LANGUAGE}
            </p>


            <div className="category-list">

                {credits.map((credit) => (

                    <div
                        key={credit.CREDIT_ID}
                        className="large-category-card"
                    >

                        <div>

                            <span>
                                {credit.ROLE_TYPE}
                            </span>

                            <h2>
                                {credit.PERSON_NAME}
                            </h2>

                        </div>

                    </div>

                ))}

            </div>

        </main>
    );
}

export default MovieDetails;