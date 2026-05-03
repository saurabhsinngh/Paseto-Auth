const bcrypt = require("bcryptjs");

const env = require("../config/env");
const { generateAccessToken } = require("../config/paseto");
const userRepository = require("../repositories/user.repository");
const AppError = require("../utils/appError");

class AuthService {
  async signup(payload) {
    const existingUser = await userRepository.findByEmailOrMobile({
      email: payload.email,
      mobile: payload.mobile
    });

    if (existingUser) {
      throw new AppError("User already exists with provided email or mobile.", 409);
    }

    const passwordHash = await bcrypt.hash(payload.password, env.auth.bcryptSaltRounds);
    const user = await userRepository.createUser({
      firstName: payload.firstName,
      lastName: payload.lastName,
      email: payload.email,
      mobile: payload.mobile,
      passwordHash
    });

    return this.userResponse(user);
  }

  async signin(payload) {
    const user = await userRepository.findByEmailOrMobile({
      email: payload.email,
      mobile: payload.mobile
    });

    if (!user) {
      throw new AppError("Invalid credentials.", 401);
    }

    const isPasswordValid = await bcrypt.compare(payload.password, user.passwordHash);
    if (!isPasswordValid) {
      throw new AppError("Invalid credentials.", 401);
    }

    if (!user.isActive) {
      throw new AppError("User account is inactive.", 403);
    }

    const now = new Date();
    const expiresAt = new Date(now.getTime() + env.auth.tokenTtlMinutes * 60 * 1000);
    const accessToken = await generateAccessToken({
      sub: user.id,
      type: "access",
      iat: now.toISOString(),
      exp: expiresAt.toISOString()
    });

    await userRepository.updateLastLogin(user.id);

    return {
      accessToken,
      tokenType: "Bearer",
      expiresAt: expiresAt.toISOString(),
      user: this.userResponse(user)
    };
  }

  userResponse(user) {
    return {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      mobile: user.mobile
    };
  }
}

module.exports = new AuthService();
