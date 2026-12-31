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
    trim: true,
    lowercase: true
  },
  googleId: {
    type: String,
    unique: true,
    sparse: true
  },
  password: {
    type: String,
    required: function () {
      return !this.googleId
    }
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  otpHash: {
    type: String
  },
  otpExpiresAt: {
    type: Date
  },
  otpAtempt: {
    type: Number,
    default: 0
  }
});

module.exports = UserSchema;