const fs = require("fs");
const { get } = require("http");

const getProfile = (req, res) => {
  res.json({
    name: "Aryan verma",
    age: 99,
    status: "Not Happy",
  });
};

const createProfile = (req, res) => {
let data=res.body
fs.writeFile("abc.txt",(`userName : ${}`))
};

module.exports={getProfile,createProfile}