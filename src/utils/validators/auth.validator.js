const yup = require("yup");

const AppError = require("../appError");

class AuthValidator {
  constructor() {
    this.emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    this.mobileRegex = /^\+?[1-9]\d{7,14}$/;
    this.passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/;

    this.signupSchema = yup
      .object({
        firstName: yup.string().trim().required("firstName is required."),
        lastName: yup
          .string()
          .trim()
          .nullable()
          .transform((value) => (value === "" ? null : value)),
        email: yup
          .string()
          .trim()
          .nullable()
          .transform((value) => (value ? value.toLowerCase() : null))
          .matches(this.emailRegex, "Invalid email format.")
          .notRequired(),
        mobile: yup
          .string()
          .trim()
          .nullable()
          .transform((value) => (value ? value.replace(/[ -]/g, "") : null))
          .matches(this.mobileRegex, "Invalid mobile format. Use E.164 format.")
          .notRequired(),
        password: yup
          .string()
          .required("password is required.")
          .matches(
            this.passwordRegex,
            "Password must be at least 8 characters and include uppercase, lowercase, number, and special character."
          )
      })
      .test("email-or-mobile", "Either email or mobile is required.", (payload) => {
        if (!payload) return false;
        return Boolean(payload.email || payload.mobile);
      });

    this.signinSchema = yup.object({
      emailOrMobile: yup.string().trim().required("emailOrMobile is required."),
      password: yup.string().required("password is required.")
    });
  }

  validateSignupPayload(payload) {
    try {
      return this.signupSchema.validateSync(payload, { abortEarly: false, stripUnknown: true });
    } catch (error) {
      this.#throwValidationError(error);
    }
  }

  validateSigninPayload(payload) {
    try {
      const sanitizedPayload = this.signinSchema.validateSync(payload, { abortEarly: false, stripUnknown: true });
      const value = sanitizedPayload.emailOrMobile;

      if (this.emailRegex.test(value.toLowerCase())) {
        return { email: value.toLowerCase(), mobile: null, password: sanitizedPayload.password };
      }

      const normalizedMobile = value.replace(/[ -]/g, "");
      if (!this.mobileRegex.test(normalizedMobile)) {
        throw new AppError("Validation failed", 422, [
          "emailOrMobile must be a valid email address or mobile number."
        ]);
      }

      return { email: null, mobile: normalizedMobile, password: sanitizedPayload.password };
    } catch (error) {
      if (error.name === "AppError") {
        throw error;
      }
      this.#throwValidationError(error);
    }
  }

  #throwValidationError(error) {
    if (error instanceof yup.ValidationError) {
      throw new AppError("Validation failed", 422, error.errors);
    }
    throw error;
  }
}

module.exports = new AuthValidator();
