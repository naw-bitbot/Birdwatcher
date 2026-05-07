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

async function fetchIllustration(birdName) {
  // Try to find vintage illustrations or paintings
  const searchQuery = `"${birdName}" AND (illustration OR painting OR drawing OR "John Gould" OR Audubon) -photo -photograph`;
  const url = `https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(searchQuery)}&srnamespace=6&utf8=&format=json&srlimit=1`;
  
  try {
    const res = await fetch(url);
    const data = await res.json();
    if (data.query.search.length > 0) {
      const title = data.query.search[0].title;
      const imageInfoUrl = `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(title)}&prop=imageinfo&iiprop=url&format=json`;
      const imgRes = await fetch(imageInfoUrl);
      const imgData = await imgRes.json();
      const pages = imgData.query.pages;
      const pageId = Object.keys(pages)[0];
      const imageUrl = pages[pageId].imageinfo[0].url;
      console.log(`Found illustration for ${birdName}: ${imageUrl}`);
      return imageUrl;
    }
  } catch(e) {}
  
  // fallback: search any illustration without strict quotes
  const fallbackQuery = `${birdName} illustration`;
  const fallbackUrl = `https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(fallbackQuery)}&srnamespace=6&utf8=&format=json&srlimit=1`;
  try {
    const res = await fetch(fallbackUrl);
    const data = await res.json();
    if (data.query.search.length > 0) {
      const title = data.query.search[0].title;
      const imageInfoUrl = `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(title)}&prop=imageinfo&iiprop=url&format=json`;
      const imgRes = await fetch(imageInfoUrl);
      const imgData = await imgRes.json();
      const pages = imgData.query.pages;
      const pageId = Object.keys(pages)[0];
      const imageUrl = pages[pageId].imageinfo[0].url;
      console.log(`Found fallback illustration for ${birdName}: ${imageUrl}`);
      return imageUrl;
    }
  } catch(e) {}
  
  console.log(`No illustration found for ${birdName}`);
  return null;
}

async function main() {
  const result = {};
  for (const bird of BIRD_NAMES) {
    const img = await fetchIllustration(bird);
    if (img) result[bird] = img;
  }
  fs.writeFileSync('illustrations.json', JSON.stringify(result, null, 2));
  console.log("Done");
}
main();
