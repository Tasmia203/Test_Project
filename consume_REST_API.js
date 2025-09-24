var Request = require("request");

// If your route is /users, adjust accordingly:
Request.get("http://localhost:7000/users", (error, response, body) => {
  if (error) {
    return console.error("Error:", error);
  }
  // Attempt to parse JSON:
  try {
    const data = JSON.parse(body);
    console.log("Parsed Data:", data);
  } catch (parseErr) {
    console.error("Could not parse JSON:", parseErr);
  }
  console.log("Raw Response Body:", body);
});

