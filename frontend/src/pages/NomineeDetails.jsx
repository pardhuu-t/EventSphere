import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:5000";

function NomineeDetails() {

    const { id } = useParams();

    const [nominee, setNominee] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        axios
            .get(`${API}/api/nominee/${id}`)
            .then((response) => {
                setNominee(response.data);
            })
            .catch((error) => {
                console.error(error);
            })
            .finally(() => {
                setLoading(false);
            });

    }, [id]);


    if (loading) {
        return (
            <div className="loading">
                Loading nominee...
            </div>
        );
    }


    if (!nominee) {
        return (
            <main className="detail-page">
                <h1>Nominee Not Found</h1>
            </main>
        );
    }


    let name = nominee.PERSON_NAME;

    if (nominee.TITLE) {
        name = nominee.TITLE;
    }

    if (nominee.PLAYER_NAME) {
        name = nominee.PLAYER_NAME;
    }


    return (
        <main className="detail-page">

            <div className="eyebrow">
                {nominee.AWARD_DOMAIN}
                {" · "}
                {nominee.NOMINEE_TYPE}
            </div>

            <h1>
                {name}
            </h1>

            <p className="detail-description">
                {nominee.CATEGORY_NAME}
            </p>


            <div className="info-panel">

                <div className="profile-circle">
                    {name?.charAt(0)}
                </div>

                <div>

                    <h2>
                        {name}
                    </h2>

                    <p>
                        Status: {nominee.NOMINATION_STATUS}
                    </p>

                    {nominee.GENDER && (
                        <p>
                            Gender: {nominee.GENDER}
                        </p>
                    )}

                    {nominee.RELEASE_YEAR && (
                        <p>
                            Release Year: {nominee.RELEASE_YEAR}
                        </p>
                    )}

                    {nominee.BATTING_STYLE && (
                        <p>
                            Batting: {nominee.BATTING_STYLE}
                        </p>
                    )}

                    {nominee.BOWLING_STYLE && (
                        <p>
                            Bowling: {nominee.BOWLING_STYLE}
                        </p>
                    )}

                </div>

            </div>


            {nominee.MOVIE_ID && (
                <div className="hero-actions">

                    <Link
                        to={`/movie/${nominee.MOVIE_ID}`}
                        className="primary-button"
                    >
                        View Movie
                    </Link>

                </div>
            )}


            {nominee.PLAYER_ID && (
                <div className="hero-actions">

                    <Link
                        to={`/player/${nominee.PLAYER_ID}`}
                        className="primary-button"
                    >
                        View Player
                    </Link>

                </div>
            )}

        </main>
    );
}

export default NomineeDetails;