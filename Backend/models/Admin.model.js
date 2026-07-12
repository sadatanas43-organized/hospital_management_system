/**
 * 
 *  models/Admin.model.js
 * 
 *  A "model" describes the SHAPE of a document that will be stored inside a
 *  MongoDB collection, and gives us a JavaScript object (AdminModel) that we
 *  can use to create, read, update, and delete admin records.
 *
 *  Think of a "Schema" as a blueprint/template, and a "Model" as the tool
 *  built from that blueprint that actually talks to the database.
 * 
 */

const mongoose = require("mongoose");

// mongoose.Schema() defines every field an "admin" document can have,
// along with the data type of each field and any validation rules.
const adminSchema = mongoose.Schema(
  {
    // A fixed label so that when we later look at a document, we can tell
    // at a glance what "role" it represents. Always defaults to "admin".
    userType: {
      type: String,
      default: "admin",
    },

    // A human-friendly, short numeric ID used for logging in
    // (separate from MongoDB's own internal _id field).
    adminID: {
      type: Number,
      required: true, // MongoDB will reject saving this document without it
    },

    adminName: {
      type: String,
    },

    email: {
      type: String,
    },

    // NOTE: this stores a HASHED password, never the plain-text password.
    // Hashing happens in the controller (see controllers/admin.controller.js)
    // right before the document is saved, using the "bcrypt" library.
    password: {
      type: String,
      required: true,
    },

    gender: {
      type: String,
    },

    age: {
      type: Number,
    },

    mobile: {
      type: Number,
      minlength: 10,
    },

    DOB: {
      type: String,
    },

    address: {
      type: String,
    },

    education: {
      type: String,
    },

    // A profile picture URL. If nothing is provided we fall back to a
    // generic placeholder image so the UI never shows a broken image icon.
    image: {
      type: String,
      default:
        "https://res.cloudinary.com/diverse/image/upload/v1674562453/diverse/oipm1ecb1yudf9eln7az.jpg",
    },
  },
  {
    // { timestamps: true } tells Mongoose to automatically add and manage
    // two extra fields on every document: "createdAt" and "updatedAt".
    // This is very handy for debugging/auditing and costs us nothing.
    timestamps: true,
  }
);

// mongoose.model("admin", adminSchema) does two things:
//   1. Registers the schema under the collection name "admin"
//      (MongoDB will actually store it in a collection called "admins" -
//      Mongoose automatically pluralizes the name).
//   2. Returns a Model class we can call .find(), .create(), etc. on.
const AdminModel = mongoose.model("admin", adminSchema);

// We export it wrapped in an object ({ AdminModel }) so that every file
// that imports it can use the same destructuring style:
//   const { AdminModel } = require("../models/Admin.model");
module.exports = { AdminModel };
