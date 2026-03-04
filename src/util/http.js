export const fetchMeals = async () => {
  try {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/meals`);
    if (!response.ok) {
      return { error: "Failed to fetch meals." };
    }
    const meals = await response.json();
    return meals;
  } catch (error) {
    return { error: error.message || "Something unexpected happened while fetching meals." };
  }
};

export const submitCheckout = async (usersData = {}) => {
  try {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(usersData),
    });
    if (!response.ok) {
      return { error: [`Request failed with status ${response.status}`] };
    }

    const orderStatus = await response.json();

    return orderStatus;
  } catch (error) {
    return { error: [error?.message] || ["An error occurred while processing your data."] };
  }
};
