import { useEffect, useState } from "react";
import {
    getVoteService,
    voteEntryService,
    deleteVoteService,
} from "../services/voteEntryService";

const VoteEntry = ({ id, voteCount, isOwner }) => {
    const [voted, setVoted] = useState(false);
    const [votes, setVotes] = useState(voteCount);
    const [loading, setLoading] = useState(false);
    const token = localStorage.getItem("token");

    // Preguntamos a la API si el usuario ya había votado esta publicación.
    useEffect(() => {
        if (!token || isOwner) return;

        let ignore = false;
        setLoading(true);

        getVoteService({ token, id })
            .then((data) => {
                if (!ignore) setVoted(data.voted);
            })
            .catch((error) => console.error(error))
            .finally(() => {
                if (!ignore) setLoading(false);
            });

        return () => {
            ignore = true;
        };
    }, [id, token, isOwner]);

    const handleClick = async () => {
        setLoading(true);

        try {
            const service = voted ? deleteVoteService : voteEntryService;
            const { totalVotes } = await service({ token, id });

            setVoted(!voted);
            setVotes(totalVotes);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            {!isOwner && (
                <button
                    onClick={handleClick}
                    disabled={loading}
                    className="like-button"
                    aria-label={voted ? "Quitar me gusta" : "Me gusta"}
                >
                    {voted ? "❤️" : "🤍"}
                </button>
            )}
            <p className="votes">{votes} Me gusta</p>
        </>
    );
};

export default VoteEntry;
