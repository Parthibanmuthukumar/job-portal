import jwt from "jsonwebtoken";

/*
  Utility function to generate JWT token
  Used for company authentication
*/

const generateToken = (payload) => {
  try {
    return jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: "30d" }
    );
  } catch (error) {
    console.log("Token Generation Error:", error.message);
    throw new Error("Token generation failed");
  }
};

export default generateToken;