export default {
  client: "sqlite3",
  connection: {
    filename: "./src/database/database.db",
  },
  pool: {
    afterCreate: (connetion: any, done: any) => {
      connetion.run("PRAGMA foreign_keys = ON"), done();
    },
  },
  useNullAsDefault: true,
  migrations: {
    extensions: "ts",
    directory: "./src/database/migrations",
  },
  seeds: {
    extensions: ["ts"],
    directory: "./src/database/seeds",
  },
};
