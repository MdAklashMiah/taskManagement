const userModel = require("../model/signup.model");

const signupController = async (req, res, next) => {
  let { name, email, password } = req.body;
  let user = new userModel({
    name,
    email,
    password,
  });

  await user
    .save()
    .then(() => {
      return res.status(201).json({
        success: true,
        message: "User Created Successfully",
        data: user,
      });
    })
    .catch((err) => {
      next(err);
    });
};

module.exports = { signupController };
