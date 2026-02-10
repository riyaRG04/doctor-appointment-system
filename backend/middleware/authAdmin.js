import jwt from "jsonwebtoken";

const authAdmin = async (req, res, next) => {
  try {
    // 1. Read Authorization header
    const authHeader = req.headers.authorization;

    // 2. Check presence
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Not Authorized, Login again",
      });
    }

    // 3. Extract token
    const token = authHeader.split(" ")[1];

    // 4. Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 5. Check admin role/email
    if (decoded.email !== process.env.ADMIN_EMAIL || decoded.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    // 6. Pass control
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};

export default authAdmin;

//orginal 
// import jwt from 'jsonwebtoken'

// //admin authentication middleware 
// const authAdmin= async (req,res,next) => {  // call back function - next 
//      try {
//         const {atoken}=req.headers
//         if(!atoken){
//             return res.json({success:false,message:'Not Autharized, Login again'})
//         }
//         // If we have atoken we need to verify this token 
//         // Inorder to do thst we need to decode it 
//         const token_decode=jwt.verify(atoken,process.env.JWT_SECRET)

//         if(token_decode!== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD){
//             return res.json({success:false,message:'Not Autharized, Login again'})
//         }
        
//         next()
//      } catch (error) {
//         console.log(error)
//         res.json({success:false,message:error.message})
//      }
// }

// export default authAdmin
