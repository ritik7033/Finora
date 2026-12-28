const { Schema } = require("mongoose")


const UserSchema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  otpHash: {
    type: String,
  },
  otpExpiresAt: {
    type: Date
  }
});

module.exports = UserSchema;
