const https = require('https');
const fs = require('fs');
const path = require('path');

const downloads = [
  // About page images
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/642c58dd8dfa9435c07723a1_Alexander%20Oaks%20Unit.webp', dest: 'public/images/about/alexander-oaks-unit.webp' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/642c5581f64fec5e14de3755_Summit%20Oaks%20Unit%20(2).webp', dest: 'public/images/about/summit-oaks-unit-2.webp' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/642c5584595b0670589e7ff2_Summit%20Oaks%20unit.webp', dest: 'public/images/about/summit-oaks-unit.webp' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/642c5581f64fec4350de3756_Park.webp', dest: 'public/images/about/park.webp' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/642c5580ffc9e2a701e86a0c_Alexander%20Oaks%20Resident.webp', dest: 'public/images/about/alexander-oaks-resident.webp' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/642c5580f0b776252182abd1_Park%20Playground.webp', dest: 'public/images/about/park-playground.webp' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/642c5580d1a27675afdd81c1_Manor%20Town%20Side%20View%202.webp', dest: 'public/images/about/manor-town-side-view.webp' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/642c5580f64fec17d4de374d_Resident%20Council%20Residents.webp', dest: 'public/images/about/resident-council.webp' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/642c558118e3c14fb912433d_Alexander%20Oaks%20Community.webp', dest: 'public/images/about/alexander-oaks-community.webp' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/642c5580014a70e775c8e161_Gilbert%20Lane9.webp', dest: 'public/images/about/gilbert-lane.webp' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/642c58ddc3a9451e7629d46d_Bridge.webp', dest: 'public/images/about/bridge.webp' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/642c58dd93cde355edb440ce_Summit%20Oaks%20Trees.webp', dest: 'public/images/about/summit-oaks-trees.webp' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/641dfaf8733f16b4a2fa319e_IMG_20230110_094402.webp', dest: 'public/images/about/img-094402.webp' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/641dfaf356c5f523e3572a5a_IMG_20230110_125841.webp', dest: 'public/images/about/img-125841.webp' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/641dfadeeee7f244a22a3dd2_IMG_20230110_112447.webp', dest: 'public/images/about/img-112447.webp' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/641dfad3657e66cd776e71c8_IMG_20230110_114911.webp', dest: 'public/images/about/img-114911.webp' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/641dfae62d6cf20869527942_IMG_20230110_100626.webp', dest: 'public/images/about/img-100626.webp' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/641dfaea8c9366cdf155682a_IMG_20230110_101024.webp', dest: 'public/images/about/img-101024.webp' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/641dfaf2b81e30bbfdc2423c_IMG_20230110_125808.webp', dest: 'public/images/about/img-125808.webp' },
  
  // About page value icons
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/640f763462fe32b4f398c49d_shield-halved.svg', dest: 'public/icons/shield-halved.svg' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/640f76279d979042bf81d871_medal.svg', dest: 'public/icons/medal.svg' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/640f7625699eadd2f16e7566_leaf.svg', dest: 'public/icons/leaf.svg' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/640f7625558dd88f981adf21_lightbulb.svg', dest: 'public/icons/lightbulb.svg' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/640f761b3dde5f404349777d_eye.svg', dest: 'public/icons/eye.svg' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/640f76219acc4bc99aca8dcb_handshake-angle.svg', dest: 'public/icons/handshake.svg' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/640f76341aff7e6037e21a6b_shield-heart.svg', dest: 'public/icons/shield-heart.svg' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/640f762b97acef6f17d4bc75_people-roof.svg', dest: 'public/icons/people-roof.svg' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/640f763ca2af9f999010e2a2_ticket.svg', dest: 'public/icons/ticket.svg' },
  
  // Housing property images
  { url: 'https://cdn.prod.website-files.com/6413523168d7adac697b91ca/642dc16c9875f2bdb3543162_IMG_20230110_115242.webp', dest: 'public/images/properties/alexander-oaks.webp' },
  { url: 'https://cdn.prod.website-files.com/6413523168d7adac697b91ca/642dc23f06d6462ec0ded47b_IMG_20230110_112232.webp', dest: 'public/images/properties/eastern-oaks.webp' },
  { url: 'https://cdn.prod.website-files.com/6413523168d7adac697b91ca/642dc29754d8c32c14877e37_Summit-Oaks_exterior04-1024x768.jpg', dest: 'public/images/properties/summit-oaks.jpg' },
  { url: 'https://cdn.prod.website-files.com/6413523168d7adac697b91ca/642dc2e77884245f202369f5_DSCN2924.webp', dest: 'public/images/properties/carson-creek.webp' },
  { url: 'https://cdn.prod.website-files.com/6413523168d7adac697b91ca/664522c699bfeb227eada8c3_IMG_20230110_101021.jpg', dest: 'public/images/properties/manor-town.jpg' },
  { url: 'https://cdn.prod.website-files.com/6413523168d7adac697b91ca/68aa2201a7d85a276434f439_P1020687.jpg', dest: 'public/images/properties/manor-town-ii.jpg' },
];

function download(url, dest) {
  return new Promise((resolve) => {
    const dir = path.dirname(dest);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        return download(res.headers.location, dest).then(resolve);
      }
      if (res.statusCode !== 200) { console.log(`FAIL [${res.statusCode}]: ${path.basename(dest)}`); resolve(); return; }
      const file = fs.createWriteStream(dest);
      res.pipe(file);
      file.on('finish', () => { file.close(); console.log(`OK: ${path.basename(dest)}`); resolve(); });
    }).on('error', () => { console.log(`ERR: ${path.basename(dest)}`); resolve(); });
  });
}

async function main() {
  console.log(`Downloading ${downloads.length} assets...`);
  for (let i = 0; i < downloads.length; i += 5) {
    await Promise.all(downloads.slice(i, i + 5).map(d => download(d.url, d.dest)));
  }
  console.log('Done!');
}
main();
