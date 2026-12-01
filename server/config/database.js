const mongoose = require("mongoose");
const { messages, errors } = require("../utils/constants/global");
require("../models/Article");
require("../models/Baby");
require("../models/Category");
require("../models/TokenBlacklist");
require("../models/Diary");
require("../models/Moment");
require("../models/User");
require("../models/Week");
require("../models/Picture");

module.exports = async () => {
  try {
    const connectionString = process.env.MONGODB_URI;

    if (!connectionString) {
      throw new Error(errors.MONGO_URL_NOT_DEFINED);
    }

    await mongoose.connect(connectionString);

    console.log(messages.DATABASE_CONNECTED);

    mongoose.connection.on("error", (err) => {
      console.error(errors.DATABASE);
      console.error(err);
    });
  } catch (err) {
    console.error(errors.DATABASE_CONNECTION);
    console.log(err);
    process.exit(1);
  }
};
