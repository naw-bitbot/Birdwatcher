import https from 'https';
import fs from 'fs';

const names = [
  "Robin", "Blue Tit", "Blackbird", "Goldfinch", "House Sparrow", "Great Tit",
  "Starling", "Woodpigeon", "Chaffinch", "Collared Dove", "Dunnock", "Magpie",
  "Coal Tit", "Long-tailed Tit", "Carrion Crow", "Jackdaw", "Greenfinch", 
  "Wren", "Song Thrush", "Feral Pigeon", "Bullfinch", "Jay", "Nuthatch",
  "Goldcrest", "Sparrowhawk", "Rook", "Swallow", "House Martin", "Swift",
  "Blackcap", "Chiffchaff", "Brambling", "Redwing", "Fieldfare", "Siskin",
  "Red Kite", "Buzzard", "Kestrel", "Tawny Owl", "Barn Owl"
];

const getImageUrl = (name) => {
  const path = name.toLowerCase().replace(/ /g, '-').replace(/'/g, '');
  return new Promise((resolve) => {
    https.get(`https://www.rspb.org.uk/birds-and-wildlife/${path}`, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        const matches = data.match(/<img[^>]+src="([^">]+)"/g);
        let img = null;
        if (matches) {
           const urls = matches.map(m => m.match(/src="([^">]+)"/)[1])
           .filter(u => !u.includes('_WIDTH_x_HEIGHT_') && !u.includes('distributionmap'))
           .filter(u => u.includes('1200x675') || u.includes('.jpg'));
           if (urls.length > 0) {
               img = urls.find(u => u.includes('1200x675')) || urls[0];
           }
        }
        resolve({name, img});
      });
    });
  });
};

(async () => {
  const results = {};
  for(let name of names) {
    const res = await getImageUrl(name);
    if(res.img) {
      if(!res.img.startsWith('http')) {
        results[name] = 'https://www.rspb.org.uk' + res.img;
      } else {
        results[name] = res.img;
      }
      console.log(`Successfully fetched ${name}`);
    } else {
      console.log(`Failed to fetch ${name}`);
    }
  }
  fs.writeFileSync('bird-images.json', JSON.stringify(results, null, 2));
})();
