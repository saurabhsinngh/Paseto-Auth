module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define(
    "User",
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
      },
      firstName: {
        type: DataTypes.STRING(80),
        allowNull: false
      },
      lastName: {
        type: DataTypes.STRING(80),
        allowNull: true
      },
      email: {
        type: DataTypes.STRING(191),
        allowNull: true,
        unique: true
      },
      mobile: {
        type: DataTypes.STRING(20),
        allowNull: true,
        unique: true
      },
      passwordHash: {
        type: DataTypes.STRING(255),
        allowNull: false
      },
      isActive: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true
      },
      lastLoginAt: {
        type: DataTypes.DATE,
        allowNull: true
      }
    },
    {
      tableName: "users",
      timestamps: true,
      underscored: true,
      indexes: [
        { unique: true, fields: ["email"] },
        { unique: true, fields: ["mobile"] }
      ]
    }
  );

  return User;
};
