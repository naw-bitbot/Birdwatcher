import fs from 'fs';

const BIRD_NAMES = [
  "Robin", "Blue Tit", "Blackbird", "Goldfinch", "House Sparrow", 
  "Great Tit", "Starling", "Chaffinch", "Dunnock", "Coal Tit", 
  "Carrion Crow", "Jackdaw", "Greenfinch", "Wren", "Song Thrush", 
  "Bullfinch", "Jay", "Goldcrest", "Sparrowhawk", "Rook", 
  "Swallow", "House Martin", "Swift", "Blackcap", "Chiffchaff", 
  "Brambling", "Redwing", "Fieldfare", "Siskin", "Red Kite", 
  "Buzzard", "Kestrel", "Tawny Owl", "Barn Owl", "Woodpigeon", 
  "Collared Dove", "Magpie", "Long-tailed Tit", "Feral Pigeon", 
  "Nuthatch"
];

const wait = (ms) => new Promise(r => setTimeout(r, ms));

async function fetchGould(birdName) {
  // We add filetype:bitmap to avoid PDFs
  const searchQuery = `"John Gould" "${birdName}" filetype:bitmap`;
  const url = `https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(searchQuery)}&srnamespace=6&utf8=&format=json&srlimit=1`;
  
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'BirdwatcherScript/1.0 (naw@example.com)' } });
    const data = await res.json();
    if (data.query && data.query.search.length > 0) {
      const title = data.query.search[0].title;
      const imageInfoUrl = `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(title)}&prop=imageinfo&iiprop=url&format=json`;
      const imgRes = await fetch(imageInfoUrl, { headers: { 'User-Agent': 'BirdwatcherScript/1.0 (naw@example.com)' } });
      const imgData = await imgRes.json();
      const pages = imgData.query.pages;
      const pageId = Object.keys(pages)[0];
      const imageUrl = pages[pageId].imageinfo[0].url;
      console.log(`Found illustration for ${birdName}: ${imageUrl}`);
      return imageUrl;
    }
  } catch(e) {
    console.error(`Error fetching ${birdName}: ${e.message}`);
  }
  return null;
}

async function main() {
  const result = {};
  for (const bird of BIRD_NAMES) {
    const img = await fetchGould(bird);
    if (img) result[bird] = img;
    await wait(1500); // 1.5 seconds delay
  }
  fs.writeFileSync('gould_illustrations.json', JSON.stringify(result, null, 2));
  console.log("Found:", Object.keys(result).length);
}
main();
