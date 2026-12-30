const fetchVote = async ({ token, id, method }) => {
    const url = `${import.meta.env.VITE_API_URL}/entries/${id}/votes`;

    const response = await fetch(url, {
        method,
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    const json = await response.json();

    if (!response.ok) throw new Error(json.message);

    return json.data;
};

export const getVoteService = ({ token, id }) =>
    fetchVote({ token, id, method: "GET" });

export const voteEntryService = ({ token, id }) =>
    fetchVote({ token, id, method: "POST" });

export const deleteVoteService = ({ token, id }) =>
    fetchVote({ token, id, method: "DELETE" });
