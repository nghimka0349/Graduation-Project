const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const e = require("express");

const userSchema = new mongoose.Schema(
  {
    // AUTHENTICATION
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },

    // PROFILE INFOR
    fullname: {
      type: String,
      default: "",
      trim: true,
    },
    avatar: {
      type: String,
      default:
        "https://static.vecteezy.com/system/resources/previews/027/448/973/non_2x/avatar-account-icon-default-social-media-profile-photo-vector.jpg",
    },
    bio: {
      type: String,
      default: "",
    },

    phone: {
      type: String,
      default: "",
    },

    address: {
      type: String,
      default: "",
    },

    // SKILLS & INTERESTS
    skillsToTeach: [
      {
        type: String,
      },
    ],
    skillsToLearn: [
      {
        type: String,
      },
    ],
    academicSubjects: [
      {
        type: String,
      },
    ],

    // REGISTRATION PROGRESS

    // trạng thái hoàn tất đăng ký
    registrationCompleted: {
      type: Boolean,
      default: false,
    },

    // bước hiện tại trong quy trình đăng ký
    /**
     * 1 - Basic Information
     * 2 - Skills & Interests
     * 3 - Complete
     */
    currentRegistrationStep: {
      type: Number,
      default: 1,
    },

    // ROLE & PERMISSIONS
    role: {
      type: String,
      enum: ["student", "admin"],
      default: "student",
    },

    // ACCOUNT STATUS

    // trạng thái xác thực (email)
    isVerified: {
      type: Boolean,
      default: true,
    },

    // trạng thái hoạt động của tài khoản
    isActive: {
      type: Boolean,
      default: true,
    },

    // SOCIAL FEATURES

    // người đang theo dõi mình
    followers: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    // người mình đang theo dõi
    following: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
  },
  {
    timestamps: true,
  }
);

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    return next();
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

module.exports = mongoose.model("User", userSchema);
