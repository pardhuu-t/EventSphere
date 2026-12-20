import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:5000";

function AwardDetails() {

    const { id } = useParams();

    const [category, setCategory] = useState(null);
    const [nominations, setNominations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const loadData = async () => {

            try {

                const [categoryRes, nominationRes] =
                    await Promise.all([
                        axios.get(`${API}/api/categories`),
                        axios.get(`${API}/api/nominations`)
                    ]);

                const selectedCategory =
                    categoryRes.data.find(
                        (item) =>
                            String(item.CATEGORY_ID) === String(id)
                    );

                const selectedNominations =
                    nominationRes.data.filter(
                        (item) =>
                            String(item.CATEGORY_ID) === String(id)
                    );

                setCategory(selectedCategory);
                setNominations(selectedNominations);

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
                Loading nominees...
            </div>
        );
    }


    if (!category) {
        return (
            <main className="detail-page">
                <h1>Category Not Found</h1>
            </main>
        );
    }


    return (
        <main className="detail-page">

            <div className="eyebrow">
                {category.AWARD_DOMAIN}
                {" · "}
                {category.AWARD_TYPE}
            </div>

            <h1>
                {category.CATEGORY_NAME}
            </h1>

            <p className="detail-description">
                Day {category.DAY_NUMBER} — {category.DAY_NAME}
            </p>


            <div className="nominee-grid">

                {nominations.map((nominee) => (

                    <Link
                        key={nominee.NOMINATION_ID}
                        to={`/nominee/${nominee.NOMINATION_ID}`}
                        className="nominee-card"
                    >

                        <div className="nominee-image">
                            {nominee.NOMINEE_NAME?.charAt(0)}
                        </div>

                        <div>

                            <span>
                                {nominee.NOMINEE_TYPE}
                            </span>

                            <h2>
                                {nominee.NOMINEE_NAME}
                            </h2>

                            <p>
                                {nominee.NOMINATION_STATUS}
                            </p>

                        </div>

                    </Link>

                ))}

            </div>

        </main>
    );
}

export default AwardDetails;