import jwt from "jsonwebtoken";

const verifyTokenAdmin = (req, res, next) => {
  try {
    const token = req.headers.authorization.split(" ")[1];
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
    const { role } = decodedToken;
    if (role === "admin" || role === "seller") {
      req.user = decodedToken;
      next();
    } else {
      res.status(401).json({ message: "Unauthorized" });
    }
  } catch (error) {
    res.status(401).json({ message: "Invalid token" });
  }
};

export default verifyTokenAdmin;
