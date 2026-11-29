// @ts-check
import { appRoot } from "@prisma/composer";
import nexttvService from "./service.mjs";

export default appRoot("nexttv", ({ provision }) => {
  provision(nexttvService);
});
