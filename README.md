# Kit Ledger

**Check whether every lab group can get a complete kit.** Enter your group count, available stock, and quantities per kit. Kit Ledger identifies the item that limits capacity and shows what you need to borrow.

[Try the live demo](https://rewaskc02-lang.github.io/kit-ledger-syntax-hacks/) · [View the Devpost submission](https://devpost.com/software/kit-ledger)

![Kit Ledger’s eight-group sample shows five complete kits and shortfalls for multimeters and jumper wires](docs/lab-stock.jpg)

## Try the sample lab

1. Open the demo and select **Load example** to see an eight-group electronics lab.
2. Change **Groups attending** to five and watch the shortfalls recalculate.
3. Select **Export CSV** to share the updated plan.

## Run locally

From the repository folder, start a local server.

```sh
python3 -m http.server 8000
```

Open [localhost:8000](http://localhost:8000). The app uses HTML, CSS, and JavaScript, and stores valid edits in the browser. It runs without external libraries, accounts, or API keys. The sample data is fictional. Development used AI assistance.
