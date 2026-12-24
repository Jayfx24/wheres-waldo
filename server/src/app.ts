import express, { type Express } from "express";
import router from "./router.ts";
import cors from "cors";
import { errorHandler } from "./middleware.ts";
const app: Express = express();

app.use(express.urlencoded({ extended: false }));

app.use(cors());
app.use(express.json());
app.use(router);



app.listen(3000, (err) => {
  if (err) {
    throw new Error(err?.message);
  }
  console.log("LIstening on port 3000");
});

app.use(errorHandler)

export default app