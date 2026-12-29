import jwt from 'jsonwebtoken';

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No token provided, authorization denied.' });
  }

  const jwtSecret = process.env.JWT_SECRET;
  if (!jwtSecret) {
    return res.status(500).json({ error: 'JWT_SECRET is not configured on the server.' });
  }

  const token = authHeader.slice('Bearer '.length).trim();

  try {
    const decoded = jwt.verify(token, jwtSecret);
    req.user = { id: decoded.userId };
    return next();
  } catch (err) {
    console.error('JWT validation error:', err.message);
    return res.status(401).json({ error: 'Token is invalid or has expired.' });
  }
};

export default authMiddleware;
