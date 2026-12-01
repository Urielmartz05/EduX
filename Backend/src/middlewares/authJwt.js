import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'edux_jwt_secret_key';
const revokedTokens = new Set();

function generateToken(user) {
    return jwt.sign(
        {
            id: user.id,
            email: user.email,
            role: user.role?.role || null,
        },
        JWT_SECRET,
        { expiresIn: '8h' }
    );
}

function revokeToken(token) {
    if (!token || typeof token !== 'string') return;
    try {
        jwt.verify(token, JWT_SECRET);
        revokedTokens.add(token);
    } catch {
        // Ignore invalid or expired tokens
    }
}

function verifyToken(req, res, next) {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;

    if (!token) {
        return res.status(401).json({ message: 'No token provided' });
    }

    if (revokedTokens.has(token)) {
        return res.status(401).json({ message: 'Session has been closed' });
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch {
        return res.status(401).json({ message: 'Invalid or expired token' });
    }
}

export { generateToken, revokeToken, verifyToken };
