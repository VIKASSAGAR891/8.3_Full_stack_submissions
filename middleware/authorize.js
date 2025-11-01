// authorize(allowedRoles) -> middleware
module.exports = function authorize(allowedRoles = []) {
// normalize single role to array
if (typeof allowedRoles === 'string') allowedRoles = [allowedRoles];


return (req, res, next) => {
if (!req.user) return res.status(401).json({ message: 'Not authenticated' });


const userRole = req.user.role;
// allow if userRole is present in allowedRoles
if (allowedRoles.length === 0 || allowedRoles.includes(userRole)) {
return next();
}


return res.status(403).json({ message: 'Access denied: insufficient role' });
};
};