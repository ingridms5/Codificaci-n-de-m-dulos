const jwt = require('jsonwebtoken');

const verifyToken = async (token) => {
  try {
    return jwt.verify(token, process.env.SECRET_KEY);
  } catch (e) {
    return null;
  }
};

const renewToken = async (tokenData) => {
  try {
    const renewedToken = jwt.sign(tokenData, process.env.SECRET_KEY);
    return renewedToken;
  } catch (error) {
    console.error(error);
    return null;
  }
};

module.exports = { verifyToken, renewToken };
