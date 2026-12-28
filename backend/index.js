const dns = require("node:dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser")
const cookieParser = require('cookie-parser')
const userRouter = require("./Routes/userRouter")
const orderRouter = require("./Routes/OrderRouter");
const PortfolioRouter = require("./Routes/PortfolioRouter");
const FundRouter = require("./Routes/fundRouter");
const apiRouter = require("./Routes/apiRouter");
const app = express();
app.set("trust proxy", 1);

app.use(cookieParser())
app.use(cors({
  origin: [
    "https://finora-blue-beta.vercel.app",
    "https://finora-rqlo.vercel.app",
    "http://localhost:5173",
    "http://localhost:5174"
  ],
  credentials: true
}));


app.use(bodyParser.json())
const PORT = process.env.PORT || 3002
const url = process.env.MONGO_URL;


app.use("/", PortfolioRouter)
app.use("/", orderRouter)
app.use("/", userRouter)
app.use("/", FundRouter)
app.use("/", apiRouter)



main().then((res) => {
  console.log("database connected!")
}).catch((err) => {
  console.log(err)
})
async function main() {
  await mongoose.connect(url)
}


app.listen(PORT, () => {
  console.log("App Started!")
})

