import { body,validationResult  } from "express-validator";
import { BadRequestError } from "../errors/customErrors.js";
import User from "../models/User.js";
const withValidationErrors =(validateValues)=>{
  return [validateValues,(req,res,next)=>{
      const errors=validationResult(req)
      if(!errors.isEmpty()){
          const errorMessages=errors.array().map((error)=>error.msg);
          console.log(errorMessages)
          if(errorMessages[0].startsWith('no job')){
              throw new NotFoundError(errorMessages);
          }
          if(errorMessages[0].startsWith('not authorized')){
              throw new UnauthorizedError('not authorized to access this route')
          }
          throw new BadRequestError(errorMessages)
      }
      next()
  }]
}
export const validateRegisterInput = withValidationErrors([
  body("email")
    .notEmpty()
    .withMessage("email is required")
    .isEmail()
    .withMessage("invalid email format")
    .custom(async (email) => {
      const user = await User.findOne({ email });
      if (user) {
        throw new BadRequestError("email already exists");
      }
    }),
]);
export const validateLoginInput = withValidationErrors([
  body("email")
    .notEmpty()
    .withMessage("email is required")
    .isEmail()
    .withMessage("invalid email format"),
]);

export const validateUpdateUser = withValidationErrors([
  body("email")
    .notEmpty()
    .withMessage("email is required")
    .isEmail()
    .withMessage("invalid email format")
    .custom(async (email, { req }) => {
      const user = await User.findOne({ email });
      if (user && user._id.toString() !== req.user.userId) {
        throw new BadRequestError("email already exists");
      }
    }),
]);
