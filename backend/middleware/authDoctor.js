import jwt from "jsonwebtoken";

const authDoctor = async (req, res, next) => {
  try {
    // 1. Read token from Authorization header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Not Authorized, Login again!",
      });
    }

    // 2. Extract token
    const dtoken = authHeader.split(" ")[1];

    // 3. Verify token
    const decoded = jwt.verify(dtoken, process.env.JWT_SECRET);
      
    // 4. Attach doctor info to request
    // 🔑 THIS LINE CREATES docId
    req.doctor = decoded;

    next();
  } catch (error) {
    console.error(error);
    res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};

export default authDoctor;
