import express from "express";
import { Request, Response } from "express";
import { client } from "@repo/db/client";

const app = express();
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.send("hello there");
});

app.post("/signup", async (req: Request, res: Response) => {
  const username = req.body.username;
  const password = req.body.password;

  const data = await client.user.create({
    data: {
      username: username,
      password: password,
    },
  });

  res.status(200).json({
    id: data.id,
  });
});

app.listen(3002);
