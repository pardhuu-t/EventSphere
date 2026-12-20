import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:5000";

function DayDetails() {

    const { id } = useParams();

    const [day, setDay] = useState(null);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const loadData = async () => {

            try {

                const [daysRes, categoriesRes] =
                    await Promise.all([
                        axios.get(`${API}/api/days`),
                        axios.get(`${API}/api/categories`)
                    ]);

                const selectedDay =
                    daysRes.data.find(
                        (item) =>
                            String(item.DAY_ID) === String(id)
                    );

                const selectedCategories =
                    categoriesRes.data.filter(
                        (item) =>
                            String(item.DAY_ID) === String(id)
                    );

                setDay(selectedDay);
                setCategories(selectedCategories);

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
                Loading festival day...
            </div>
        );
    }


    if (!day) {
        return (
            <main className="detail-page">
                <h1>Day Not Found</h1>
            </main>
        );
    }


    return (
        <main className="detail-page">

            <div className="eyebrow">
                DAY {String(day.DAY_NUMBER).padStart(2, "0")}
            </div>

            <h1>
                {day.DAY_NAME}
            </h1>

            <p className="detail-description">
                {new Date(day.EVENT_DATE).toLocaleDateString(
                    "en-IN",
                    {
                        weekday: "long",
                        day: "numeric",
                        month: "long",
                        year: "numeric"
                    }
                )}
            </p>

            <div className="category-list">

                {categories.map((category) => (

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

                        </div>

                        <strong>→</strong>

                    </Link>

                ))}

            </div>

        </main>
    );
}

export default DayDetails;