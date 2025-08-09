// setup connection to database
import { Sequelize } from 'sequelize';
const sequelize = new Sequelize('databasename', 'root', 'password', {
    host: 'localhost',
    dialect: 'mysql'
});

//export the sequelize connection object
export default sequelize;