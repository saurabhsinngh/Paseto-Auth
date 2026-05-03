const authService = require("../services/auth.service");
const { successResponse } = require("../utils/apiResponse");
const asyncHandler = require("../utils/asyncHandler");
const authValidator = require("../utils/validators/auth.validator");

class AuthController {
  constructor() {
    this.signup = asyncHandler(this.signup.bind(this));
    this.signin = asyncHandler(this.signin.bind(this));
  }

  async signup(req, res) {
    const payload = authValidator.validateSignupPayload(req.body);
    const result = await authService.signup(payload);

    return successResponse(res, {
      statusCode: 201,
      message: "Signup successful.",
      data: result
    });
  }

  async signin(req, res) {
    const payload = authValidator.validateSigninPayload(req.body);
    const result = await authService.signin(payload);

    return successResponse(res, {
      statusCode: 200,
      message: "Signin successful.",
      data: result
    });
  }
}

module.exports = new AuthController();
