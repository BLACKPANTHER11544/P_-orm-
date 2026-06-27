import express from "express";
const app = express();
app.use(express.json());
app.get("/", (req, res) => {
    res.json({ message: "hello from PRISMA_ORM" });
});
app.listen(8080, () => {
    console.log("Listening to 8080");
});
//# sourceMappingURL=index.js.map