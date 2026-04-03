import Joi from "joi";

class BaseDto{
    static schema = Joi.object({})

    static validate(data){
        const {error, value} = this.schema.validate(data, {
            abortEarly: false,//Show all errors (not just first)
            stripUnknown: true//Extra fields removed
        })
        if(error){
            const error = error.details.map((d)=>d.message)
            return {error, value: null}
        }
        return {error: null, value}
    }
}
//if(error) runs when the input data does not satisfy the Joi validation rules.
export default BaseDto