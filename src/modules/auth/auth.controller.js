import * as authService from "./auth.service.js"
import ApiResponse from "../../common/utils/api-response"
//just handling calls, what to do with call is 
//written in auth.services.js
const register = async (req, res)=>{
    const user = await authService.register(req.body)
    ApiResponse.created(res, "Registration success", user)
}

export { register }