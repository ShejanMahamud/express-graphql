import express from "express";
import * as fs from "fs";
import { buildSchema } from "graphql";
import { createHandler } from "graphql-http";
import path from "path";
import { resolvers } from "./src/schema/resolvers";
const app = express();

app.use(express.json());

const schemaSDL = fs.readFileSync(
  path.join(__dirname, "src", "schema", "schema.graphql"),
  "utf-8"
);
const schema = buildSchema(schemaSDL);

app.all(
  "/graphql",
  createHandler({
    schema,
    rootValue: resolvers,
  })
);

app.listen(3333, () => {
  console.log(`Server is running at port 3333`);
});
