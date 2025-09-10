export const isAdmin = async (req, res, next) => {
  try {
    if (!req.user) {
      return res
        .status(404)
        .json({ succes: false, message: `unauthorized access` });
    }

    if (req.user.role !== "admin") {
      return res
        .status(403)
        .json({ success: false, message: `access denied.Admins only!` });
    }
    next();
  } catch (err) {
    return res
      .status(500)
      .json({ succes: false, message: `server not responding ${err}` });
  }
};
