

const http = require("http");
const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "users.json");

const server = http.createServer( (req, res) => {

    let body = "";

    req.on("data", chunk => {
        body += chunk.toString();
    });

    req.on("end", () => {
        const data = JSON.parse(body);

        if(!data.hasOwnProperty("email") || !data.hasOwnProperty("password")) {
            res.writeHead(400, {"Content-Type": "application/json"});

            const jsonResponse = JSON.stringify({success: false, message: "Missing email or password!"});
            res.end(jsonResponse);
            return;
        }

        // Ucitaj korisnike iz fajla users.json
        let users = JSON.parse( fs.readFileSync(filePath, "utf8") );

        const exists = users.some(user => user.email === data.email);

        if(exists) {
            const errorResponse = JSON.stringify({success: false, message: "This user already exists"});
            res.writeHead(409, {"Content-Type":"application/json"});
            res.end(errorResponse);
            return;
        }

        // Dodaj korisnika u varijablu users
        users.push(data);

        // Upisi nazad podatke u users.json
        fs.writeFileSync(filePath, JSON.stringify(users));

        const successResponse = JSON.stringify({success: true, message: "Uspesno ste pozvali API!"});
        res.end(successResponse);

    });

});


server.listen(3000);