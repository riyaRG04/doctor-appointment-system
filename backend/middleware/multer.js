import multer from "multer";

// configuration for diskstorage
const storage=multer.diskStorage({
    filename: function(req,file,callback){
        callback(null,file.originalname)
    }
})

// create instance of this multer using diskstorage

const upload=multer({storage})

export default upload