const express = require("express");
const router = express.Router();
const User = require("../models/User");
const { body, validationResult } = require("express-validator");
const jwt=require("jsonwebtoken")
const bcrypt=require("bcryptjs");
const jwtsecret="qwertyuiopasdfghjklzxcvbnmqwertyuiop"

router.post(
  "/createuser",
  [
    body("email").isEmail(),
    body("name").isLength({ min: 5 }),
    body("password",'incorrect password').isLength({ min: 5 }),
  ],

  async (req, res) => {

   const salt=await bcrypt.genSalt(10);
   //A salt is a random string added to your password before hashing it.
   //It generates a random salt string.The 10 is the salt rounds (security level).The 10 is the salt rounds (security level).10 is a standard level.
   
   let secPassword=await bcrypt.hash(req.body.password,salt);
   //Convert user's real password into a secure hashed password using that salt.
   //hash(password, salt) = "Mix password + security key → convert to unreadable text."

    try {
      const errors = validationResult(req);
      //validationResult(req) checks if input fields (email, name, password) failed the validation rules you wrote earlier.
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      await User.create({
        name: req.body.name,
        password: secPassword,
        email: req.body.email,
        location: req.body.location,
      });
      res.json({ success: true });
    } catch (error) {
      console.log("error");
      res.json({ success: false });
    }
  }
);


router.post(
  "/loginuser",
   [
    body("email").isEmail(),
    body("password",'incorrect password').isLength({ min: 5 }),
  ],async (req, res) => {
    let email=req.body.email;
    try {
       const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      let userData = await User.findOne({email});
       if(!userData){
            return res.status(400).json({ errors: "try logging with proper details"});
       }
       const pwdCompare = await bcrypt.compare(req.body.password, userData.password);
      if (!pwdCompare) {
        return res.status(400).json({ errors: "Invalid password" });
      } 
       const data={
        user:{
          id:userData.id
        }
       }
       const authToken=jwt.sign(data,jwtsecret);
       return res.json({ success: true,authToken:authToken });
    } catch (error) {
      console.log("error");
      res.json({ success: false });
    }
  }
);

module.exports = router;
