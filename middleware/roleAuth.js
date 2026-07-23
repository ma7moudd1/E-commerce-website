const authorizeRole = (allowedRoles = []) => {
  return (req, res, next) => {
    const role = (req.headers['x-role'] || req.headers.role || '').toString().toLowerCase();

    if (!allowedRoles.includes(role)) {
      return res.status(403).json({
        error: 'Forbidden: insufficient role permissions',
      });
    }

    next();
  };
};

module.exports = authorizeRole;
