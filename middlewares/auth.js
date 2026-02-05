let success=true;

export const checkAuth = (req, res, next) => {
    const token = req.headers.token
    console.log("Extracted Token:", token);
    
    if(success){
        console.log("Auth checked");
        next();
    }
    else{
        console.log("Auth failed");
        return res.status(400).json({
            message:"Failed auth"
        });
    }
};

export const validateUserId = (req,res,next)=>{
    const {id} = req.params;
    // if(typeof(id)!=="number"){
    //     return res.status(400).json({
    //         success:false,
    //         message:"User ID is not a number"
    //     });
    // }
    if(!id || id.length<5){
        console.log("Validation failed");
        return res.status(400).json({
            success:false,
            message:"Invalid user ID"
        });
    }
    
    else{
        console.log("Validation passed");
        next();
    }
}
