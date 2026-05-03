const { Op } = require("sequelize");
const { User } = require("../models");

async function findByEmailOrMobile({ email, mobile }) {
  const conditions = [];
  if (email) conditions.push({ email });
  if (mobile) conditions.push({ mobile });

  if (!conditions.length) return null;

  return User.findOne({
    where: {
      [Op.or]: conditions
    }
  });
}

async function createUser(payload) {
  return User.create(payload);
}

async function updateLastLogin(userId) {
  await User.update(
    { lastLoginAt: new Date() },
    {
      where: { id: userId }
    }
  );
}

module.exports = {
  findByEmailOrMobile,
  createUser,
  updateLastLogin
};
