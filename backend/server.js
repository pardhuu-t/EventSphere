const express = require("express");
const cors = require("cors");
const { getConnection } = require("./db");

const app = express();

app.use(cors());
app.use(express.json());


// =====================================================
// HOME
// =====================================================

app.get("/", (req, res) => {
    res.json({
        message: "EventSphere Backend Running"
    });
});


// =====================================================
// EVENT
// =====================================================

app.get("/api/event", async (req, res) => {

    let connection;

    try {

        connection = await getConnection();

        const result = await connection.execute(`
            SELECT
                event_id,
                event_name,
                edition_year,
                start_date,
                end_date
            FROM EVENT
            ORDER BY event_id
        `);

        res.json(result.rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Failed to fetch event"
        });

    } finally {

        if (connection) {
            await connection.close();
        }

    }
});


// =====================================================
// EVENT DAYS
// =====================================================

app.get("/api/days", async (req, res) => {

    let connection;

    try {

        connection = await getConnection();

        const result = await connection.execute(`
            SELECT
                day_id,
                event_id,
                day_number,
                day_name,
                event_date
            FROM EVENT_DAY
            ORDER BY day_number
        `);

        res.json(result.rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Failed to fetch event days"
        });

    } finally {

        if (connection) {
            await connection.close();
        }

    }
});


// =====================================================
// VENUES
// =====================================================

app.get("/api/venues", async (req, res) => {

    let connection;

    try {

        connection = await getConnection();

        const result = await connection.execute(`
            SELECT
                venue_id,
                venue_name,
                city,
                capacity
            FROM VENUE
            ORDER BY venue_id
        `);

        res.json(result.rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Failed to fetch venues"
        });

    } finally {

        if (connection) {
            await connection.close();
        }

    }
});


// =====================================================
// CEREMONIES
// =====================================================

app.get("/api/ceremonies", async (req, res) => {

    let connection;

    try {

        connection = await getConnection();

        const result = await connection.execute(`
            SELECT
                ac.ceremony_id,
                ed.day_number,
                ed.day_name,
                v.venue_name,
                v.city,
                ac.start_time,
                ac.end_time
            FROM AWARD_CEREMONY ac
            JOIN EVENT_DAY ed
                ON ac.day_id = ed.day_id
            JOIN VENUE v
                ON ac.venue_id = v.venue_id
            ORDER BY ed.day_number
        `);

        res.json(result.rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Failed to fetch ceremonies"
        });

    } finally {

        if (connection) {
            await connection.close();
        }

    }
});


// =====================================================
// INDUSTRIES
// =====================================================

app.get("/api/industries", async (req, res) => {

    let connection;

    try {

        connection = await getConnection();

        const result = await connection.execute(`
            SELECT
                industry_id,
                industry_name,
                language
            FROM INDUSTRY
            ORDER BY industry_name
        `);

        res.json(result.rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Failed to fetch industries"
        });

    } finally {

        if (connection) {
            await connection.close();
        }

    }
});


// =====================================================
// MOVIES
// =====================================================

app.get("/api/movies", async (req, res) => {

    let connection;

    try {

        connection = await getConnection();

        const result = await connection.execute(`
            SELECT
                m.movie_id,
                m.title,
                m.release_year,
                i.industry_name,
                i.language
            FROM MOVIE m
            JOIN INDUSTRY i
                ON m.industry_id = i.industry_id
            ORDER BY m.title
        `);

        res.json(result.rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Failed to fetch movies"
        });

    } finally {

        if (connection) {
            await connection.close();
        }

    }
});


// =====================================================
// MOVIE DETAILS
// =====================================================

app.get("/api/movie/:id", async (req, res) => {

    let connection;

    try {

        connection = await getConnection();

        const result = await connection.execute(
            `
            SELECT
                m.movie_id,
                m.title,
                m.release_year,
                i.industry_name,
                i.language
            FROM MOVIE m
            JOIN INDUSTRY i
                ON m.industry_id = i.industry_id
            WHERE m.movie_id = :id
            `,
            {
                id: req.params.id
            }
        );

        res.json(result.rows[0] || null);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Failed to fetch movie"
        });

    } finally {

        if (connection) {
            await connection.close();
        }

    }
});


// =====================================================
// MOVIE CREDITS
// =====================================================

app.get("/api/movie/:id/credits", async (req, res) => {

    let connection;

    try {

        connection = await getConnection();

        const result = await connection.execute(
            `
            SELECT
                mc.credit_id,
                cp.person_id,
                cp.person_name,
                cp.gender,
                cp.date_of_birth,
                mc.role_type
            FROM MOVIE_CREDIT mc
            JOIN CINEMA_PERSON cp
                ON mc.person_id = cp.person_id
            WHERE mc.movie_id = :id
            ORDER BY mc.credit_id
            `,
            {
                id: req.params.id
            }
        );

        res.json(result.rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Failed to fetch movie credits"
        });

    } finally {

        if (connection) {
            await connection.close();
        }

    }
});


// =====================================================
// CINEMA PEOPLE
// =====================================================

app.get("/api/people", async (req, res) => {

    let connection;

    try {

        connection = await getConnection();

        const result = await connection.execute(`
            SELECT
                person_id,
                person_name,
                gender,
                date_of_birth
            FROM CINEMA_PERSON
            ORDER BY person_name
        `);

        res.json(result.rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Failed to fetch cinema people"
        });

    } finally {

        if (connection) {
            await connection.close();
        }

    }
});


// =====================================================
// AWARD CATEGORIES
// =====================================================

app.get("/api/categories", async (req, res) => {

    let connection;

    try {

        connection = await getConnection();

        const result = await connection.execute(`
            SELECT
                ac.category_id,
                ac.category_name,
                ac.award_domain,
                ac.award_type,
                ac.day_id,
                ed.day_number,
                ed.day_name
            FROM AWARD_CATEGORY ac
            JOIN EVENT_DAY ed
                ON ac.day_id = ed.day_id
            ORDER BY ac.category_id
        `);

        res.json(result.rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Failed to fetch categories"
        });

    } finally {

        if (connection) {
            await connection.close();
        }

    }
});


// =====================================================
// CRICKETERS
// =====================================================

app.get("/api/cricketers", async (req, res) => {

    let connection;

    try {

        connection = await getConnection();

        const result = await connection.execute(`
            SELECT
                player_id,
                player_name,
                date_of_birth,
                batting_style,
                bowling_style
            FROM CRICKETER
            ORDER BY player_name
        `);

        res.json(result.rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Failed to fetch cricketers"
        });

    } finally {

        if (connection) {
            await connection.close();
        }

    }
});


// =====================================================
// PLAYER DETAILS
// =====================================================

app.get("/api/player/:id", async (req, res) => {

    let connection;

    try {

        connection = await getConnection();

        const playerResult = await connection.execute(
            `
            SELECT
                player_id,
                player_name,
                date_of_birth,
                batting_style,
                bowling_style
            FROM CRICKETER
            WHERE player_id = :id
            `,
            {
                id: req.params.id
            }
        );

        const performanceResult = await connection.execute(
            `
            SELECT
                pp.performance_id,
                cm.match_id,
                cm.match_type,
                cm.opponent,
                cm.match_date,
                pp.runs,
                pp.wickets,
                pp.catches,
                pp.strike_rate,
                pp.economy_rate
            FROM PLAYER_PERFORMANCE pp
            JOIN CRICKET_MATCH cm
                ON pp.match_id = cm.match_id
            WHERE pp.player_id = :id
            ORDER BY cm.match_date
            `,
            {
                id: req.params.id
            }
        );

        res.json({
            player: playerResult.rows[0] || null,
            performances: performanceResult.rows
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Failed to fetch player details"
        });

    } finally {

        if (connection) {
            await connection.close();
        }

    }
});


// =====================================================
// CRICKET MATCHES
// =====================================================

app.get("/api/matches", async (req, res) => {

    let connection;

    try {

        connection = await getConnection();

        const result = await connection.execute(`
            SELECT
                cm.match_id,
                cm.match_type,
                cm.opponent,
                cm.match_date,
                v.venue_name,
                v.city
            FROM CRICKET_MATCH cm
            JOIN VENUE v
                ON cm.venue_id = v.venue_id
            ORDER BY cm.match_date
        `);

        res.json(result.rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Failed to fetch cricket matches"
        });

    } finally {

        if (connection) {
            await connection.close();
        }

    }
});


// =====================================================
// PLAYER PERFORMANCE
// =====================================================

app.get("/api/performances", async (req, res) => {

    let connection;

    try {

        connection = await getConnection();

        const result = await connection.execute(`
            SELECT
                pp.performance_id,
                c.player_name,
                cm.match_type,
                cm.opponent,
                pp.runs,
                pp.wickets,
                pp.catches,
                pp.strike_rate,
                pp.economy_rate
            FROM PLAYER_PERFORMANCE pp
            JOIN CRICKETER c
                ON pp.player_id = c.player_id
            JOIN CRICKET_MATCH cm
                ON pp.match_id = cm.match_id
            ORDER BY pp.performance_id
        `);

        res.json(result.rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Failed to fetch performances"
        });

    } finally {

        if (connection) {
            await connection.close();
        }

    }
});


// =====================================================
// NOMINATIONS
// =====================================================

app.get("/api/nominations", async (req, res) => {

    let connection;

    try {

        connection = await getConnection();

        const result = await connection.execute(`
            SELECT
                n.nomination_id,
                n.category_id,
                ac.category_name,
                ac.award_domain,
                ac.award_type,
                n.nominee_type,
                n.person_id,
                n.movie_id,
                n.player_id,
                COALESCE(
                    cp.person_name,
                    m.title,
                    c.player_name
                ) AS nominee_name,
                n.nomination_status
            FROM NOMINATION n
            JOIN AWARD_CATEGORY ac
                ON n.category_id = ac.category_id
            LEFT JOIN CINEMA_PERSON cp
                ON n.person_id = cp.person_id
            LEFT JOIN MOVIE m
                ON n.movie_id = m.movie_id
            LEFT JOIN CRICKETER c
                ON n.player_id = c.player_id
            ORDER BY n.nomination_id
        `);

        res.json(result.rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Failed to fetch nominations"
        });

    } finally {

        if (connection) {
            await connection.close();
        }

    }
});


// =====================================================
// NOMINEE DETAILS
// =====================================================

app.get("/api/nominee/:id", async (req, res) => {

    let connection;

    try {

        connection = await getConnection();

        const result = await connection.execute(
            `
            SELECT
                n.nomination_id,
                n.category_id,
                n.nominee_type,
                n.person_id,
                n.movie_id,
                n.player_id,
                n.nomination_status,

                ac.category_name,
                ac.award_domain,
                ac.award_type,

                cp.person_name,
                cp.gender,
                cp.date_of_birth,

                m.title,
                m.release_year,

                c.player_name,
                c.batting_style,
                c.bowling_style

            FROM NOMINATION n

            JOIN AWARD_CATEGORY ac
                ON n.category_id = ac.category_id

            LEFT JOIN CINEMA_PERSON cp
                ON n.person_id = cp.person_id

            LEFT JOIN MOVIE m
                ON n.movie_id = m.movie_id

            LEFT JOIN CRICKETER c
                ON n.player_id = c.player_id

            WHERE n.nomination_id = :id
            `,
            {
                id: req.params.id
            }
        );

        res.json(result.rows[0] || null);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Failed to fetch nominee"
        });

    } finally {

        if (connection) {
            await connection.close();
        }

    }
});


// =====================================================
// JURY MEMBERS
// =====================================================

app.get("/api/jury", async (req, res) => {

    let connection;

    try {

        connection = await getConnection();

        const result = await connection.execute(`
            SELECT
                jury_id,
                jury_name,
                role,
                expertise
            FROM JURY_MEMBER
            ORDER BY jury_id
        `);

        res.json(result.rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Failed to fetch jury members"
        });

    } finally {

        if (connection) {
            await connection.close();
        }

    }
});


// =====================================================
// JURY EVALUATIONS
// =====================================================

app.get("/api/evaluations", async (req, res) => {

    let connection;

    try {

        connection = await getConnection();

        const result = await connection.execute(`
            SELECT
                je.evaluation_id,
                jm.jury_name,
                ac.category_name,
                COALESCE(
                    cp.person_name,
                    m.title,
                    c.player_name
                ) AS nominee_name,
                je.score,
                je.comments,
                je.evaluated_at
            FROM JURY_EVALUATION je
            JOIN JURY_MEMBER jm
                ON je.jury_id = jm.jury_id
            JOIN NOMINATION n
                ON je.nomination_id = n.nomination_id
            JOIN AWARD_CATEGORY ac
                ON n.category_id = ac.category_id
            LEFT JOIN CINEMA_PERSON cp
                ON n.person_id = cp.person_id
            LEFT JOIN MOVIE m
                ON n.movie_id = m.movie_id
            LEFT JOIN CRICKETER c
                ON n.player_id = c.player_id
            ORDER BY je.evaluation_id
        `);

        res.json(result.rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Failed to fetch evaluations"
        });

    } finally {

        if (connection) {
            await connection.close();
        }

    }
});


// =====================================================
// VOTERS
// =====================================================

app.get("/api/voters", async (req, res) => {

    let connection;

    try {

        connection = await getConnection();

        const result = await connection.execute(`
            SELECT
                voter_id,
                voter_name,
                email
            FROM VOTER
            ORDER BY voter_id
        `);

        res.json(result.rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Failed to fetch voters"
        });

    } finally {

        if (connection) {
            await connection.close();
        }

    }
});


// =====================================================
// PUBLIC VOTE COUNTS
// =====================================================

app.get("/api/votes/counts", async (req, res) => {

    let connection;

    try {

        connection = await getConnection();

        const result = await connection.execute(`
            SELECT
                ac.category_id,
                ac.category_name,

                n.nomination_id,

                COALESCE(
                    cp.person_name,
                    m.title,
                    c.player_name
                ) AS nominee_name,

                COUNT(pv.vote_id) AS vote_count

            FROM PUBLIC_VOTE pv

            JOIN AWARD_CATEGORY ac
                ON pv.category_id = ac.category_id

            JOIN NOMINATION n
                ON pv.nomination_id = n.nomination_id

            LEFT JOIN CINEMA_PERSON cp
                ON n.person_id = cp.person_id

            LEFT JOIN MOVIE m
                ON n.movie_id = m.movie_id

            LEFT JOIN CRICKETER c
                ON n.player_id = c.player_id

            GROUP BY
                ac.category_id,
                ac.category_name,
                n.nomination_id,
                cp.person_name,
                m.title,
                c.player_name

            ORDER BY
                ac.category_name,
                vote_count DESC
        `);

        res.json(result.rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Failed to fetch vote counts"
        });

    } finally {

        if (connection) {
            await connection.close();
        }

    }
});


// =====================================================
// CAST PUBLIC VOTE
// =====================================================

app.post("/api/votes", async (req, res) => {

    let connection;

    try {

        const {
            voter_id,
            category_id,
            nomination_id
        } = req.body;

        if (!voter_id || !category_id || !nomination_id) {
            return res.status(400).json({
                error: "voter_id, category_id and nomination_id are required"
            });
        }

        connection = await getConnection();

        await connection.execute(
            `
            INSERT INTO PUBLIC_VOTE
            (
                vote_id,
                voter_id,
                category_id,
                nomination_id,
                voted_at
            )
            VALUES
            (
                public_vote_seq.NEXTVAL,
                :voter_id,
                :category_id,
                :nomination_id,
                SYSTIMESTAMP
            )
            `,
            {
                voter_id,
                category_id,
                nomination_id
            },
            {
                autoCommit: true
            }
        );

        res.json({
            success: true,
            message: "Vote submitted successfully"
        });

    } catch (error) {

        console.error(error);

        if (error.errorNum === 1) {

            return res.status(400).json({
                error: "This voter has already voted in this category"
            });

        }

        res.status(500).json({
            error: "Failed to submit vote"
        });

    } finally {

        if (connection) {
            await connection.close();
        }

    }
});


// =====================================================
// AWARD RESULTS
// =====================================================

app.get("/api/results", async (req, res) => {

    let connection;

    try {

        connection = await getConnection();

        const result = await connection.execute(`
            SELECT
                ar.result_id,
                ar.category_id,
                ar.nomination_id,
                ac.category_name,

                COALESCE(
                    cp.person_name,
                    m.title,
                    c.player_name
                ) AS winner,

                ar.result_type,
                ar.declared_at

            FROM AWARD_RESULT ar

            JOIN AWARD_CATEGORY ac
                ON ar.category_id = ac.category_id

            JOIN NOMINATION n
                ON ar.nomination_id = n.nomination_id

            LEFT JOIN CINEMA_PERSON cp
                ON n.person_id = cp.person_id

            LEFT JOIN MOVIE m
                ON n.movie_id = m.movie_id

            LEFT JOIN CRICKETER c
                ON n.player_id = c.player_id

            ORDER BY ar.result_id
        `);

        res.json(result.rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Failed to fetch results"
        });

    } finally {

        if (connection) {
            await connection.close();
        }

    }
});


// =====================================================
// STATISTICS / DASHBOARD
// =====================================================

app.get("/api/stats", async (req, res) => {

    let connection;

    try {

        connection = await getConnection();

        const queries = await Promise.all([
            connection.execute(`SELECT COUNT(*) AS total_movies FROM MOVIE`),
            connection.execute(`SELECT COUNT(*) AS total_categories FROM AWARD_CATEGORY`),
            connection.execute(`SELECT COUNT(*) AS total_nominations FROM NOMINATION`),
            connection.execute(`SELECT COUNT(*) AS total_cricketers FROM CRICKETER`),
            connection.execute(`SELECT COUNT(*) AS total_votes FROM PUBLIC_VOTE`),
            connection.execute(`SELECT COUNT(*) AS total_winners FROM AWARD_RESULT`)
        ]);

        res.json({
            total_movies: queries[0].rows[0].TOTAL_MOVIES,
            total_categories: queries[1].rows[0].TOTAL_CATEGORIES,
            total_nominations: queries[2].rows[0].TOTAL_NOMINATIONS,
            total_cricketers: queries[3].rows[0].TOTAL_CRICKETERS,
            total_votes: queries[4].rows[0].TOTAL_VOTES,
            total_winners: queries[5].rows[0].TOTAL_WINNERS
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Failed to fetch statistics"
        });

    } finally {

        if (connection) {
            await connection.close();
        }

    }
});


// =====================================================
// START SERVER
// =====================================================

app.listen(process.env.PORT || 5000, () => {

    console.log(
        `EventSphere backend running on port ${process.env.PORT || 5000}`
    );

});