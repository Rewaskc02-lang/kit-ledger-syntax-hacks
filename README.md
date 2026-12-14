# Kit Ledger

A stock and borrowing calculator for student lab sessions. Set a group count, list available supplies and enter how many of each item go into a kit. The smallest per-item capacity sets the total. The borrowing list shows how many of each item are missing for the planned group count.

## Run locally

Run `python3 -m http.server 8000` from this folder and open http://localhost:8000 in a current browser. The sample is an eight-group electronics lab. Try changing the group count to five, then export the resulting plan as CSV.

The application uses HTML, CSS and JavaScript without external libraries, APIs, accounts or keys. It stores valid edits in the browser. Sample quantities are fictional. Development used AI assistance.
