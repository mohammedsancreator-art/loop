import express from "express";

const router = express.Router();

router.get("/send", (_req, res) => {
  res.send("Send messages endpoint");
});
export default router;
