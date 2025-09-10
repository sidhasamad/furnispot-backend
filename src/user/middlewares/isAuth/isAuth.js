import jwt from "jsonwebtoken";

export const isAuthenticate = (req, res, next) => {
  const token = req.cookies.token;
  console.log("token in middleware", req.cookies)

  if (!token)
    return res.status(404).json({ success: false, message: `token required` });

  jwt.verify(token, process.env.TOKEN_SECRET, (err, decoded) => {
    if (err) {
      return res
        .status(403)
        .json({ success: false, message: `token verification failed` });
    }
    req.user = decoded;
    next();
  });
};
