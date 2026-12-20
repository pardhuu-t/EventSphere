import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:5000";

function Awards() {

    const [categories, setCategories] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        axios
            .get(`${API}/api/categories`)
            .then((response) => {
                setCategories(response.data);
            })
            .catch((error) => {
                console.error(error);
            })
            .finally(() => {
                setLoading(false);
            });

    }, []);


    const filteredCategories = categories.filter((category) => {

        const text = `
            ${category.CATEGORY_NAME}
            ${category.AWARD_DOMAIN}
            ${category.AWARD_TYPE}
            ${category.DAY_NAME}
        `.toLowerCase();

        return text.includes(search.toLowerCase());

    });


    if (loading) {
        return (
            <div className="loading">
                Loading award categories...
            </div>
        );
    }


    return (
        <main className="detail-page">

            <div className="eyebrow">
                EVENTSPHERE AWARDS
            </div>

            <h1>
                Award Categories
            </h1>

            <p className="detail-description">
                Search and explore all EventSphere award categories.
            </p>


            <div className="search-box">

                <input
                    type="text"
                    placeholder="Search awards, domain or award type..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>


            <div className="category-list">

                {filteredCategories.map((category) => (

                    <Link
                        key={category.CATEGORY_ID}
                        to={`/award/${category.CATEGORY_ID}`}
                        className="large-category-card"
                    >

                        <div>

                            <span>
                                {category.AWARD_DOMAIN}
                                {" · "}
                                {category.AWARD_TYPE}
                            </span>

                            <h2>
                                {category.CATEGORY_NAME}
                            </h2>

                            <p>
                                Day {category.DAY_NUMBER}
                                {" — "}
                                {category.DAY_NAME}
                            </p>

                        </div>

                        <strong>→</strong>

                    </Link>

                ))}

            </div>


            {filteredCategories.length === 0 && (
                <div className="loading">
                    No award categories found.
                </div>
            )}

        </main>
    );
}

export default Awards;