import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000";

function Voting() {

    const [categories, setCategories] = useState([]);
    const [nominations, setNominations] = useState([]);
    const [voters, setVoters] = useState([]);

    const [categoryId, setCategoryId] = useState("");
    const [nominationId, setNominationId] = useState("");
    const [voterId, setVoterId] = useState("");

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(true);


    useEffect(() => {

        const loadData = async () => {

            try {

                const [
                    categoriesRes,
                    nominationsRes,
                    votersRes
                ] = await Promise.all([
                    axios.get(`${API}/api/categories`),
                    axios.get(`${API}/api/nominations`),
                    axios.get(`${API}/api/voters`)
                ]);

                setCategories(categoriesRes.data);
                setNominations(nominationsRes.data);
                setVoters(votersRes.data);

            } catch (error) {

                console.error(error);

            } finally {

                setLoading(false);

            }
        };

        loadData();

    }, []);


    const filteredNominations =
        nominations.filter(
            (item) =>
                String(item.CATEGORY_ID) ===
                String(categoryId)
        );


    const submitVote = async (event) => {

        event.preventDefault();

        setMessage("");

        if (!voterId || !categoryId || !nominationId) {

            setMessage(
                "Please select voter, category and nominee."
            );

            return;
        }


        try {

            await axios.post(
                `${API}/api/votes`,
                {
                    voter_id: voterId,
                    category_id: categoryId,
                    nomination_id: nominationId
                }
            );

            setMessage(
                "✓ Your vote has been submitted successfully."
            );

            setNominationId("");

        } catch (error) {

            setMessage(
                error.response?.data?.error ||
                "Unable to submit vote."
            );

        }
    };


    if (loading) {
        return (
            <div className="loading">
                Loading voting system...
            </div>
        );
    }


    return (
        <main className="detail-page">

            <div className="eyebrow">
                PEOPLE'S CHOICE
            </div>

            <h1>
                Cast Your Vote
            </h1>

            <p className="detail-description">
                Choose your category and favourite nominee.
                Each voter can vote once per category.
            </p>


            <form
                className="vote-panel"
                onSubmit={submitVote}
            >

                <label>
                    Voter
                </label>

                <select
                    value={voterId}
                    onChange={(e) =>
                        setVoterId(e.target.value)
                    }
                >

                    <option value="">
                        Select voter
                    </option>

                    {voters.map((voter) => (

                        <option
                            key={voter.VOTER_ID}
                            value={voter.VOTER_ID}
                        >
                            {voter.VOTER_NAME}
                            {" — "}
                            {voter.EMAIL}
                        </option>

                    ))}

                </select>


                <label>
                    Award Category
                </label>

                <select
                    value={categoryId}
                    onChange={(e) => {

                        setCategoryId(e.target.value);
                        setNominationId("");

                    }}
                >

                    <option value="">
                        Select category
                    </option>

                    {categories
                        .filter(
                            (category) =>
                                category.AWARD_TYPE === "PUBLIC" ||
                                category.AWARD_TYPE === "HYBRID"
                        )
                        .map((category) => (

                            <option
                                key={category.CATEGORY_ID}
                                value={category.CATEGORY_ID}
                            >
                                {category.CATEGORY_NAME}
                            </option>

                        ))}

                </select>


                <label>
                    Nominee
                </label>

                <select
                    value={nominationId}
                    onChange={(e) =>
                        setNominationId(e.target.value)
                    }
                    disabled={!categoryId}
                >

                    <option value="">
                        Select nominee
                    </option>

                    {filteredNominations.map((nominee) => (

                        <option
                            key={nominee.NOMINATION_ID}
                            value={nominee.NOMINATION_ID}
                        >
                            {nominee.NOMINEE_NAME}
                        </option>

                    ))}

                </select>


                <button
                    type="submit"
                    className="primary-button vote-submit"
                >
                    Submit Vote
                </button>


                {message && (
                    <div className="vote-message">
                        {message}
                    </div>
                )}

            </form>

        </main>
    );
}

export default Voting;