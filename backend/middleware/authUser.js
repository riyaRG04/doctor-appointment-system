import jwt from "jsonwebtoken";

const authUser = async (req, res, next) => {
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
    const token = authHeader.split(" ")[1];

    // 3. Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 4. Attach user info to request
    // 🔑 THIS LINE CREATES userId
    req.userId = decoded.id;

    next();
  } catch (error) {
    console.error(error);
    res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};

export default authUser;


// import jwt from 'jsonwebtoken'

// // User Authentication middleware
// const authUser = async (req ,res,next) => {
//     try {
        
//         const {token} = req.headers
//         if (!token) {
//             return res.json({success:false,message:'Not Authorized, Login again!'})
//         }

//         const token_decode = jwt.verify(token,process.env.JWT_SECRET)
//         req.body.userId = token_decode.id
//         next()

//     } catch (error) {
//         console.log(error)
//         res.json({success:false,message:error.message})
        
//     }
// }

// export default authUser