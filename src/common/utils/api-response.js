class ApiResponse{
 static ok(res, message, data = null){//This is a function inside class (called method)
    return res.status(200).json({
        success: true,
        message,
        data
    })
 }

 static created(res, message, data = null){//This is a function inside class (called method)
    return res.status(201).json({
        success: true,
        message,
        data
    })
 }

 static noContent(res){
    return res.status(204).send()
 }
}
//call it like
//Api-response.ok();

export default ApiResponse