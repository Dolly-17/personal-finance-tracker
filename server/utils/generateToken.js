import jwt from 'jsonwebtoken';

// Function to generate a signed JWT token containing the user's ID
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d', // Token remains valid for 30 days
  });
};

export default generateToken;