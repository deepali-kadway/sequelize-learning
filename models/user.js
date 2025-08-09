import { Sequelize, DataTypes } from 'sequelize';
import sequelize from "../config.js"; // Import the sequelize connection from parent directory

const User = sequelize.define(
    'User',
    {
        // Define the model attributes
        id: {
            type: DataTypes.INTEGER,
            allowNull: false, // This field cannot be null
            primaryKey: true,
            autoIncrement: true,
        },
        email: {
            type: DataTypes.STRING,
            unique: true, // This field must be unique
            allowNull: false,
        },
        password:{
            type: DataTypes.STRING,
            allowNull: false,
        }
    },
    {
        // Other model options go here
        timestamps: false, // Disable createdAt and updatedAt fields
    },
);

export default User; // Export the User model