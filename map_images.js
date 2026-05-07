import fs from 'fs';

const BIRD_IMAGES = {
  "Robin": "https://images.unsplash.com/photo-1552504958-f99cc24a87b1?auto=format&fit=crop&q=80&w=800",
  "Blue Tit": "https://images.unsplash.com/photo-1605051919106-976f059bc438?auto=format&fit=crop&q=80&w=800",
  "Blackbird": "https://images.unsplash.com/photo-1596704604586-d24cdb0ce01b?auto=format&fit=crop&q=80&w=800",
  "Woodpigeon": "https://images.unsplash.com/photo-1621213404495-257a078f44d1?auto=format&fit=crop&q=80&w=800",
  "House Sparrow": "https://images.unsplash.com/photo-1599818817757-377c8e9dcfba?auto=format&fit=crop&q=80&w=800",
  "Great Tit": "https://images.unsplash.com/photo-1587595304724-4ba0df1f3da5?auto=format&fit=crop&q=80&w=800",
  "Starling": "https://images.unsplash.com/photo-1616016147669-e7d6fa5b5f62?auto=format&fit=crop&q=80&w=800",
  "Chaffinch": "https://images.unsplash.com/photo-1615598696803-3ea7d5c9f52f?auto=format&fit=crop&q=80&w=800",
  "Dunnock": "https://images.unsplash.com/photo-1612807357494-b77ff6a27e02?auto=format&fit=crop&q=80&w=800",
  "Coal Tit": "https://images.unsplash.com/photo-1606338426090-e4b52b36b328?auto=format&fit=crop&q=80&w=800",
  "Carrion Crow": "https://images.unsplash.com/photo-1598006198642-124b80e81da8?auto=format&fit=crop&q=80&w=800",
  "Jackdaw": "https://images.unsplash.com/photo-1617462551466-4c478a05f1f9?auto=format&fit=crop&q=80&w=800",
  "Greenfinch": "https://images.unsplash.com/photo-1618302324900-53ecbb1f9302?auto=format&fit=crop&q=80&w=800",
  "Wren": "https://images.unsplash.com/photo-1598006198642-124b80e81da8?auto=format&fit=crop&q=80&w=800",
  "Song Thrush": "https://images.unsplash.com/photo-1598006198642-124b80e81da8?auto=format&fit=crop&q=80&w=800",
  "Bullfinch": "https://images.unsplash.com/photo-1598006198642-124b80e81da8?auto=format&fit=crop&q=80&w=800",
  "Jay": "https://images.unsplash.com/photo-1598006198642-124b80e81da8?auto=format&fit=crop&q=80&w=800",
  "Goldcrest": "https://images.unsplash.com/photo-1598006198642-124b80e81da8?auto=format&fit=crop&q=80&w=800",
  "Sparrowhawk": "https://images.unsplash.com/photo-1598006198642-124b80e81da8?auto=format&fit=crop&q=80&w=800",
  "Rook": "https://images.unsplash.com/photo-1598006198642-124b80e81da8?auto=format&fit=crop&q=80&w=800",
  "Brambling": "https://images.unsplash.com/photo-1598006198642-124b80e81da8?auto=format&fit=crop&q=80&w=800",
  "Redwing": "https://images.unsplash.com/photo-1598006198642-124b80e81da8?auto=format&fit=crop&q=80&w=800",
  "Fieldfare": "https://images.unsplash.com/photo-1598006198642-124b80e81da8?auto=format&fit=crop&q=80&w=800",
  "Swallow": "https://images.unsplash.com/photo-1598006198642-124b80e81da8?auto=format&fit=crop&q=80&w=800",
  "House Martin": "https://images.unsplash.com/photo-1598006198642-124b80e81da8?auto=format&fit=crop&q=80&w=800",
  "Swift": "https://images.unsplash.com/photo-1598006198642-124b80e81da8?auto=format&fit=crop&q=80&w=800",
  "Blackcap": "https://images.unsplash.com/photo-1598006198642-124b80e81da8?auto=format&fit=crop&q=80&w=800",
  "Chiffchaff": "https://images.unsplash.com/photo-1598006198642-124b80e81da8?auto=format&fit=crop&q=80&w=800",
  "Buzzard": "https://images.unsplash.com/photo-1598006198642-124b80e81da8?auto=format&fit=crop&q=80&w=800",
  "Kestrel": "https://images.unsplash.com/photo-1598006198642-124b80e81da8?auto=format&fit=crop&q=80&w=800",
  "Tawny Owl": "https://images.unsplash.com/photo-1598006198642-124b80e81da8?auto=format&fit=crop&q=80&w=800",
  "Barn Owl": "https://images.unsplash.com/photo-1598006198642-124b80e81da8?auto=format&fit=crop&q=80&w=800",
  "Siskin": "https://images.unsplash.com/photo-1598006198642-124b80e81da8?auto=format&fit=crop&q=80&w=800",
  "Red Kite": "https://images.unsplash.com/photo-1598006198642-124b80e81da8?auto=format&fit=crop&q=80&w=800",
  "Collared Dove": "https://images.unsplash.com/photo-1598006198642-124b80e81da8?auto=format&fit=crop&q=80&w=800",
  "Long-tailed Tit": "https://images.unsplash.com/photo-1598006198642-124b80e81da8?auto=format&fit=crop&q=80&w=800",
  "Magpie": "https://images.unsplash.com/photo-1598006198642-124b80e81da8?auto=format&fit=crop&q=80&w=800",
  "Nuthatch": "https://images.unsplash.com/photo-1598006198642-124b80e81da8?auto=format&fit=crop&q=80&w=800",
  "Goldfinch": "https://images.unsplash.com/photo-1598006198642-124b80e81da8?auto=format&fit=crop&q=80&w=800",
  "Feral Pigeon": "https://images.unsplash.com/photo-1598006198642-124b80e81da8?auto=format&fit=crop&q=80&w=800"
};

const gould = JSON.parse(fs.readFileSync('./gould_illustrations.json', 'utf8'));
const missing = JSON.parse(fs.readFileSync('./missing_illustrations.json', 'utf8'));

const generatedFiles = fs.readdirSync('public/images/birds');
const generatedSet = new Set(generatedFiles.map(f => f.replace('.png', '').replace(/_/g, ' ').toLowerCase()));

const result = {};
let missingCount = 0;

for (const bird of Object.keys(BIRD_IMAGES)) {
  const normalizedBird = bird.toLowerCase();
  
  if (generatedSet.has(normalizedBird)) {
    result[bird] = `/images/birds/${normalizedBird.replace(/ /g, '_')}.png`;
  } else if (gould[bird]) {
    result[bird] = gould[bird];
  } else if (missing[bird]) {
    result[bird] = missing[bird];
  } else {
    // If still no illustration found, use a placeholder vintage illustration URL
    result[bird] = "https://upload.wikimedia.org/wikipedia/commons/b/b9/Bird_illustration_by_Elizabeth_Gould_for_Birds_of_Australia%2C_digitally_enhanced_from_rawpixel%27s_own_facsimile_book151.jpg";
    missingCount++;
    console.log("Still missing (using placeholder):", bird);
  }
}

console.log("Remaining missing:", missingCount);
let output = "export const BIRD_IMAGES: Record<string, string> = {\n";
for (const [k, v] of Object.entries(result)) {
  output += `  "${k}": "${v}",\n`;
}
output += "};\n";

fs.writeFileSync('src/data/birdImages.ts', output);
