const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args));

const consumeAPI = async function () {
  try {
    // Make sure the URL matches your server's route
    const response = await fetch('http://localhost:7000/users');
    const data = await response.json();
    console.log("Fetched Users:", data);
  } catch (error) {
    console.error("Error fetching API:", error);
  }
};

consumeAPI();

