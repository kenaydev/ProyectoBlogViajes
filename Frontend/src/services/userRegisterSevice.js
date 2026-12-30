const registerUserService = async ({ username, email, password }) => {
    const url = `${import.meta.env.VITE_API_URL}/users/register`;

    const res = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, email, password }),
    });

    const json = await res.json();

    if (!res.ok) throw new Error(json.message);

    return json;
};

export default registerUserService;
