import fs from 'fs';
const birdNames = ["Robin", "Blue Tit", "Blackbird", "Magpie"];

async function searchGould(name) {
  const q = `"Birds of Great Britain" "${name}" filetype:jpg`;
  const url = `https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(q)}&srnamespace=6&utf8=&format=json&srlimit=1`;
  const res = await fetch(url);
  const data = await res.json();
  if (data.query.search.length > 0) {
    console.log(`Found for ${name}:`, data.query.search[0].title);
  } else {
    console.log(`Not found for ${name}`);
  }
}
async function run() {
  for (const b of birdNames) await searchGould(b);
}
run();
