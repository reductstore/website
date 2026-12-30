const { app } = require("@azure/functions");
const { handleForm } = require("../lib/handler");

app.http("forms", {
  route: "forms/{form}",
  methods: ["POST"],
  authLevel: "anonymous",
  handler: handleForm,
});
