import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:5000";

function PlayerDetails() {

    const { id } = useParams();

    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        axios
            .get(`${API}/api/player/${id}`)
            .then((response) => {
                setData(response.data);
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
                Loading player...
            </div>
        );
    }


    if (!data?.player) {
        return (
            <main className="detail-page">
                <h1>Player Not Found</h1>
            </main>
        );
    }


    const player = data.player;


    return (
        <main className="detail-page">

            <div className="eyebrow">
                CRICKET PLAYER
            </div>

            <h1>
                {player.PLAYER_NAME}
            </h1>

            <p className="detail-description">
                {player.BATTING_STYLE}
                {" · "}
                {player.BOWLING_STYLE}
            </p>


            <div className="info-panel">

                <div className="profile-circle">
                    {player.PLAYER_NAME?.charAt(0)}
                </div>

                <div>

                    <h2>
                        {player.PLAYER_NAME}
                    </h2>

                    <p>
                        Batting: {player.BATTING_STYLE}
                    </p>

                    <p>
                        Bowling: {player.BOWLING_STYLE}
                    </p>

                </div>

            </div>


            <div className="section-heading">
                <h2>Performances</h2>
            </div>


            <div className="category-list">

                {data.performances.map((performance) => (

                    <div
                        key={performance.PERFORMANCE_ID}
                        className="large-category-card"
                    >

                        <div>

                            <span>
                                {performance.MATCH_TYPE}
                            </span>

                            <h2>
                                vs {performance.OPPONENT}
                            </h2>

                            <p>
                                Runs: {performance.RUNS}
                                {" · "}
                                Wickets: {performance.WICKETS}
                                {" · "}
                                Catches: {performance.CATCHES}
                            </p>

                        </div>

                    </div>

                ))}

            </div>

        </main>
    );
}

export default PlayerDetails;