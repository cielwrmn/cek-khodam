import express from "express";
import bodyParser from "body-parser";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
let pass = "";

const benda = [
    "singa", "harimau", "lele", "rubah", "serigala", "anjing", "kucing",
    "kelinci", "tikus", "monyet", "platipus", "burung hantu", "rusa", "gajah",
    "benteng", "jerapah", "elang", "gurita", "lumba-lumba", "burung beo",
    "ikan hiu", "paus", "kodok", "cicak", "kecoa", "semut", "belalang",
    "kepiting", "udang", "kuda laut", "cumi-cumi", "ubur-ubur", "teripang",
    "musang", "tupai", "beruang", "panda", "naga", "kambing", "domba",
    "kancil", "mermaid", "salamander", "lebah", "kunang-kunang", "ikan pari",
    "kalajengking", "kupu-kupu", "gorilla", "laron", "tawon", "trenggiling",
    "sugar glider", "buaya", "koala", "cacing", "kapibara", "nyamuk", "lalat",
    "capung", "t-rex", "rusa", "quokka", "kaki seribu", "cheetah", "puma",
    "laba-laba", "kecebong", "babi", "sapi"
];

const sifat = [
    "hitam", "putih", "merah", "pink", "abu-abu", "bau", "bersih", "mewah",
    "miskin", "cina", "gatal", "sakit", "cantik", "ganteng", "jelek", "sampah",
    "halus", "manja", "kasar", "halu", "keren", "alay", "bego", "kiyowo",
    "raksasa", "mungil", "pemarah", "pendendam", "boros", "kecepirit", "unik",
    "bertalenta", "misterius", "sinister", "psikopat", "tidak berguna", "sigma",
    "skibidi", "rizzler", "coquette", "swiftie", "cringe", "basic", "GOAT",
    "mid", "moody", "slay", "woke", "kurban", "kepedean", "ambisius", "caper",
    "haram", "berdosa", "gold digger", "centil", "sok ganteng", "sok keren"
];

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

function writeName(req, res, next) {
    pass = req.body?.password || "";
    if (pass) console.log(pass);
    next();
}

app.use(writeName);

app.get("/", (req, res) => {
    res.render("index.ejs");
});

app.post("/submit", (req, res) => {
    const bendaItem = benda[Math.floor(Math.random() * benda.length)];
    const sifatItem = sifat[Math.floor(Math.random() * sifat.length)];
    res.render("index.ejs", {
        adjective: sifatItem,
        noun: bendaItem,
        pass: pass
    });
});

if (process.env.NODE_ENV !== "production") {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`Server berjalan di http://localhost:${PORT}`);
    });
}

export default app;