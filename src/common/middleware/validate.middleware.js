import ApiError from "../utils/api-error";

//This middleware = automatic validator before controller
const validate = (Dtoclass) => {
    return (req,res,next)=>{
       const {errors,value} = Dtoclass.validate(req.body)
       if(errors){
        throw ApiError.badRequest(errors.join("; "))//written this code in api-error.js
       }
       req.body = value //if we dont write this - Then your controller will receive the original (raw) data, not the cleaned one.
       next()
    }
}

export default validate