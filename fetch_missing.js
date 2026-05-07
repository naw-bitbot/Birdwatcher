import fs from 'fs';

const MISSING = [
  "Bullfinch", "Goldcrest", "Sparrowhawk", "Rook", "Brambling", 
  "Redwing", "Fieldfare", "Siskin", "Red Kite", "Collared Dove", 
  "Long-tailed Tit", "Feral Pigeon"
];

async function fetchWiki(birdName) {
  const searchQuery = `"${birdName}" illustration filetype:bitmap`;
  const url = `https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(searchQuery)}&srnamespace=6&utf8=&format=json&srlimit=1`;
  
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'BirdwatcherScript/1.0' } });
    const data = await res.json();
    if (data.query && data.query.search.length > 0) {
      const title = data.query.search[0].title;
      const imageInfoUrl = `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(title)}&prop=imageinfo&iiprop=url&format=json`;
      const imgRes = await fetch(imageInfoUrl, { headers: { 'User-Agent': 'BirdwatcherScript/1.0' } });
      const imgData = await imgRes.json();
      const pages = imgData.query.pages;
      const pageId = Object.keys(pages)[0];
      return pages[pageId].imageinfo[0].url;
    }
  } catch(e) {}
  return null;
}

async function main() {
  const result = {};
  for (const bird of MISSING) {
    const img = await fetchWiki(bird);
    if (img) result[bird] = img;
  }
  fs.writeFileSync('missing_illustrations.json', JSON.stringify(result, null, 2));
  console.log("Found missing:", Object.keys(result).length);
}
main();
