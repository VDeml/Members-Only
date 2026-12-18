#! /usr/bin/env node
const { Client } = require("pg");

const createTables = `
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  membership_status BOOLEAN NOT NULL DEFAULT FALSE,
  admin_status BOOLEAN NOT NULL DEFAULT FALSE

);
CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  title VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  added TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  user_id INTEGER NOT NULL REFERENCES users(id)

);

`;
// TODO: DONT FORGET TO INSERT SOME DEFAULT MESSAGES AND ONE OR TWO USERS FOR DEPLOYMENT


async function main() {
  console.log("seeding...");
  const client = new Client({
    connectionString: process.argv[2], // https://nodejs.org/docs/latest/api/process.html#processargv
  });
  await client.connect();
  await client.query(createTables); //the query to populate the db
  await client.end();
  console.log("done");
}

main();
