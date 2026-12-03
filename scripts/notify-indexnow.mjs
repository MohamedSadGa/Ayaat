const KEY = "9b33ca1dc8e14ef799cd5e330522d465";
const rawHost = process.env.INDEXNOW_HOST || "";
const host = rawHost.replace(/^https?:\/\//i, "").replace(/\/+$/, "");

if (!host) {
  console.error("Missing INDEXNOW_HOST environment variable.");
  process.exit(1);
}

const baseUrl = `https://${host}`;
const keyLocation = `${baseUrl}/${KEY}.txt`;
const urlList = [`${baseUrl}/`];

const response = await fetch("https://api.indexnow.org/IndexNow", {
  method: "POST",
  headers: {
    "Content-Type": "application/json; charset=utf-8"
  },
  body: JSON.stringify({
    host,
    key: KEY,
    keyLocation,
    urlList
  })
});

const text = await response.text();
console.log("IndexNow status:", response.status, text);

if (!response.ok) {
  process.exit(1);
}
