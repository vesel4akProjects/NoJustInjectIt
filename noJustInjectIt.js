const express = require("express");
const { exec } = require("child_process");

const app = express();
app.use(express.json());

const args = process.argv.slice(2);
let port = 3000;
let endpoint = "run";

for (let i = 0; i < args.length; i++) {
    if (args[i] === "-p" || args[i] === "--port") {
        port = parseInt(args[i + 1], 10);
        i++;
    } else if (args[i] === "-e" || args[i] === "--endpoint") {
        endpoint = args[i + 1];
        i++;
    }
}

const runCommand = (cmd, res) => {
    if (!cmd) {
        return res.status(400).send("Missing 'cmd' parameter");
    }
    exec(cmd, (error, stdout, stderr) => {
        if (error) {
            res.send(`Error: ${error.message}`);
        } else if (stderr) {
            res.send(`stderr: ${stderr}`);
        } else {
            res.send(stdout || "Command executed successfully (no output)");
        }
    });
};

app.get(`/${endpoint}`, (req, res) => {
    runCommand(req.query.cmd, res);
});
app.post(`/${endpoint}`, (req, res) => {
    runCommand(req.body.cmd, res);
});

app.listen(port, () => {
    console.log(`NoJustInjectIt running on port ${port}`);
    console.log(`Endpoint: /${endpoint}`);
});