import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv'
import path from 'path'


import notesRoutes from './routes/notesRoute.js'
import { connectDb } from './config/db.js';
import ratelimiter from './middleware/rateLimiter.js';


dotenv.config();


const app = express();
const PORT = process.env.PORT || 5001
const __dirname = path.resolve()

//middleware
if(process.env.NODE_ENV !== "production"){
app.use(
  cors({
    origin: "http://localhost:5173",
  }))
}

app.use(express.json());
app.use(ratelimiter);



app.use('/api/notes', notesRoutes)


if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../Frontend/dist")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../Frontend/dist/index.html"));
});
}

connectDb().then(() => {

  app.listen(PORT, () => {
    console.log("Server is running on PORT:", PORT)
  });
})

console.log("NODE_ENV:", process.env.NODE_ENV);
console.log("__dirname:", __dirname);


