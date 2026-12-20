import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:5000";

function Home() {

    const [event, setEvent] = useState(null);
    const [days, setDays] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const loadData = async () => {

            try {

                const [eventRes, daysRes] = await Promise.all([
                    axios.get(`${API}/api/event`),
                    axios.get(`${API}/api/days`)
                ]);

                setEvent(eventRes.data[0]);
                setDays(daysRes.data);

            } catch (error) {

                console.error(error);

            } finally {

                setLoading(false);

            }
        };

        loadData();

    }, []);


    if (loading) {
        return (
            <div className="loading">
                Loading EventSphere...
            </div>
        );
    }


    return (
        <>

            <section className="hero-section">

                <div className="hero-content">

                    <div className="eyebrow">
                        {event?.EDITION_YEAR} GLOBAL EXCELLENCE FESTIVAL
                    </div>

                    <h1>
                        Event<span>Sphere</span>
                    </h1>

                    <p className="hero-description">
                        A three-day celebration of excellence across
                        cinema, cricket and entertainment. Discover
                        nominees, explore award categories and celebrate
                        outstanding achievements.
                    </p>

                    <div className="hero-actions">

                        <Link
                            to="/awards"
                            className="primary-button"
                        >
                            Explore Awards
                        </Link>

                        <Link
                            to="/vote"
                            className="secondary-button"
                        >
                            People's Choice
                        </Link>

                    </div>

                </div>

                <div className="hero-orb">
                    ES
                </div>

            </section>


            <section className="event-strip">

                <div>
                    <small>EVENT</small>
                    <strong>
                        {event?.EVENT_NAME}
                    </strong>
                </div>

                <div>
                    <small>DURATION</small>
                    <strong>
                        {days.length} Days
                    </strong>
                </div>

                <div>
                    <small>EDITION</small>
                    <strong>
                        {event?.EDITION_YEAR}
                    </strong>
                </div>

                <div>
                    <small>DOMAINS</small>
                    <strong>
                        Cinema · Cricket
                    </strong>
                </div>

            </section>


            <section className="content-section">

                <div className="section-heading">

                    <div>
                        <h2>The Festival</h2>
                    </div>

                    <p>
                        Three days dedicated to recognising
                        exceptional achievements.
                    </p>

                </div>


                <div className="day-grid">

                    {days.map((day, index) => (

                        <Link
                            key={day.DAY_ID}
                            to={`/day/${day.DAY_ID}`}
                            className={`day-card day-${index + 1}`}
                        >

                            <div className="day-top">

                                <span>
                                    DAY{" "}
                                    {String(day.DAY_NUMBER).padStart(2, "0")}
                                </span>

                                <span className="day-date">
                                    {new Date(
                                        day.EVENT_DATE
                                    ).toLocaleDateString(
                                        "en-IN",
                                        {
                                            day: "2-digit",
                                            month: "short"
                                        }
                                    )}
                                </span>

                            </div>

                            <div>

                                <h3>
                                    {day.DAY_NAME}
                                </h3>

                                <p>
                                    Explore the awards, ceremonies
                                    and experiences scheduled for
                                    this day.
                                </p>

                            </div>

                        </Link>

                    ))}

                </div>

            </section>

        </>
    );
}

export default Home;