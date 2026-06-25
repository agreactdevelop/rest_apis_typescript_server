import { Sequelize } from "sequelize-typescript";
import dotenv from "dotenv";

dotenv.config();

// const db = new Sequelize(
//   "postgresql://rest_api_node_typescript_57kq_user:oU8mF6XQCfscfUMR5v0gNQ1SPVNDbNCC@dpg-d8s1fupo3t8c73el2j6g-a.frankfurt-postgres.render.com/rest_api_node_typescript_57kq",
//   { dialectOptions: { ssl: { require: false } } },
// );
const db = new Sequelize(process.env.DATABASE_URL, {
  models: [__dirname + "/../models/**/*"],
  logging: false,
});

export default db;
