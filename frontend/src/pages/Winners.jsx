import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000";

function Winners() {

    const [results, setResults] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        axios
            .get(`${API}/api/results`)
            .then((response) => {
                setResults(response.data);
            })
            .catch((error) => {
                console.error(error);
            })
            .finally(() => {
                setLoading(false);
            });

    }, []);


    const filteredResults = results.filter((result) => {

        const text = `
            ${result.CATEGORY_NAME}
            ${result.WINNER}
            ${result.RESULT_TYPE}
        `.toLowerCase();

        return text.includes(search.toLowerCase());

    });


    if (loading) {
        return (
            <div className="loading">
                Loading winners...
            </div>
        );
    }


    return (
        <main className="detail-page">

            <div className="eyebrow">
                EVENTSPHERE
            </div>

            <h1>
                Winners
            </h1>

            <p className="detail-description">
                Search official EventSphere award results.
            </p>


            <div className="search-box">

                <input
                    type="text"
                    placeholder="Search winners or award categories..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>


            <div className="category-list">

                {filteredResults.map((result) => (

                    <div
                        key={result.RESULT_ID}
                        className="large-category-card"
                    >

                        <div>

                            <span>
                                {result.RESULT_TYPE}
                            </span>

                            <h2>
                                {result.CATEGORY_NAME}
                            </h2>

                            <p>
                                {result.WINNER}
                            </p>

                        </div>

                        <strong>
                            🏆
                        </strong>

                    </div>

                ))}

            </div>


            {filteredResults.length === 0 && (
                <div className="loading">
                    No winners found.
                </div>
            )}

        </main>
    );
}

export default Winners;