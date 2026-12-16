
const mongoose = require("mongoose");

const resourceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },

  category: {
    type: String,
    required: true,
    enum: ["Rights", "Scheme", "Helpline", "Organization"]
  },

  description: {
    type: String,
    required: true,
    minlength: 20,
    trim: true
  },

  contactNumber: {
    type: String,
    default: ""
  },

  websiteLink: {
    type: String,
    default: "",
    validate: {
      validator: function (value) {
        if (!value) return true;
        return /^https?:\/\/.+\..+/.test(value);
      },
      message: "Please enter a valid website URL"
    }
  },

  dateAdded: {
    type: Date,
    default: Date.now
  }
});

const Resource = mongoose.model("Resource", resourceSchema);

module.exports = Resource;
