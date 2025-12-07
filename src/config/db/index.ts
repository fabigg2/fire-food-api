import { Sequelize, DataType } from 'sequelize';


const sequelize = new Sequelize({
    dialect: 'mssql',
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 1433,
    database: process.env.DB_NAME || 'database',
    username: process.env.DB_USER || 'username',
    password: process.env.DB_PASSWORD || 'password',
    dialectOptions: {
        options: {
            trustServerCertificate: true
        }
    }
});

sequelize.authenticate()
    .then(() => {
        console.log('Database connection has been established successfully.');
    })
    .catch((error) => {
        console.error('Unable to connect to the database:', error);
    });





export default sequelize;