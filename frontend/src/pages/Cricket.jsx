import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:5000";

function Cricket() {

    const [players, setPlayers] = useState([]);
    const [matches, setMatches] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const loadData = async () => {

            try {

                const [playersRes, matchesRes] =
                    await Promise.all([
                        axios.get(`${API}/api/cricketers`),
                        axios.get(`${API}/api/matches`)
                    ]);

                setPlayers(playersRes.data);
                setMatches(matchesRes.data);

            } catch (error) {

                console.error(error);

            } finally {

                setLoading(false);

            }
        };

        loadData();

    }, []);


    const filteredPlayers = players.filter((player) => {

        const text = `
            ${player.PLAYER_NAME}
            ${player.BATTING_STYLE}
            ${player.BOWLING_STYLE}
        `.toLowerCase();

        return text.includes(search.toLowerCase());

    });


    if (loading) {
        return (
            <div className="loading">
                Loading cricket...
            </div>
        );
    }


    return (
        <main className="detail-page">

            <div className="eyebrow">
                EVENTSPHERE CRICKET
            </div>

            <h1>
                Cricket
            </h1>

            <p className="detail-description">
                Search cricket players and explore match information.
            </p>


            <div className="search-box">

                <input
                    type="text"
                    placeholder="Search players, batting or bowling style..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>


            <div className="section-heading">
                <h2>Players</h2>
            </div>


            <div className="nominee-grid">

                {filteredPlayers.map((player) => (

                    <Link
                        key={player.PLAYER_ID}
                        to={`/player/${player.PLAYER_ID}`}
                        className="nominee-card"
                    >

                        <div className="nominee-image">
                            {player.PLAYER_NAME?.charAt(0)}
                        </div>

                        <div>

                            <span>
                                CRICKETER
                            </span>

                            <h2>
                                {player.PLAYER_NAME}
                            </h2>

                            <p>
                                {player.BATTING_STYLE}
                            </p>

                        </div>

                    </Link>

                ))}

            </div>


            {filteredPlayers.length === 0 && (
                <div className="loading">
                    No players found.
                </div>
            )}


            <div className="section-heading">
                <h2>Matches</h2>
            </div>


            <div className="category-list">

                {matches.map((match) => (

                    <div
                        key={match.MATCH_ID}
                        className="large-category-card"
                    >

                        <div>

                            <span>
                                {match.MATCH_TYPE}
                            </span>

                            <h2>
                                vs {match.OPPONENT}
                            </h2>

                            <p>
                                {match.VENUE_NAME}
                                {" · "}
                                {match.CITY}
                            </p>

                        </div>

                    </div>

                ))}

            </div>

        </main>
    );
}

export default Cricket;