import express from "express";
import bodyParser from "body-parser";
import ejs from "ejs";
import qr from "qr-image";
import fs from "fs";

const app = express();
const port = 3000;

app.use(express.static("public"));

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.get("/", (req, res) => {
    res.render("index.ejs");
});

var count = 0;

app.post("/add", (req,res) => {
    const url = req.body.URL;
    console.log(url);
    var qr_svg = qr.image(url);
    qr_svg.pipe(fs.createWriteStream("./public/images/qr_img.png"));
    count++;
    fs.appendFile("URL.txt", count + ". " + url + "\n", (err) => {
      if (err) throw err;
      console.log("The URL has been appended!");
    });

    res.render("index.ejs", {
      URL : url
    });
});

app.listen(port, () => {
  console.log(`Backend server is running on http://localhost:${port}`);
});

