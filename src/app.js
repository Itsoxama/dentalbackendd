const express = require("express");
const cors = require("cors");
const dotenv=require('dotenv')



const dbConnect= require('./dbConnect');

const sendEmail = require("./utils/sendEmail");
const userRouter = require("./routes/dentist.router");
const analyticsRouter = require("./routes/analytics.router");
dbConnect();
const app = express();
dotenv.config();
console.log(cors());
app.use(cors({
    origin:'*'
}));
app.use(express.json());
app.use(userRouter);
app.use(analyticsRouter);



module.exports = app