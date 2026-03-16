const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');

const downloads = [
  // Logo
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/6519d5b1c9eeec6fba1ebbae_hatc-logo-text.svg', dest: 'public/images/hatc-logo-text.svg' },
  // Footer logo
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/68756695e1ba1b7da40f7001_hatc-footer-logo.svg', dest: 'public/images/hatc-footer-logo.svg' },
  // Favicon
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/6875655385fa2661719157f1_favicon.png', dest: 'public/favicon.png' },
  // Hero/carousel background image
  { url: 'https://cdn.prod.website-files.com/6413523168d7adac697b91ca/69a5fe2c29c23e3c0fb523ef_family%201%20.jpg', dest: 'public/images/hero-family.jpg' },
  
  // Social media icons
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/6799146816d76bbec01ea819_x-twitter.svg', dest: 'public/social/x-twitter.svg' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/644aa3e6a7e67b477d877b6a_facebook-f.svg', dest: 'public/social/facebook.svg' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/644aa3efc321eba26ae2b3b6_instagram.svg', dest: 'public/social/instagram.svg' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/644aa3f36788d8842646dac4_linkedin-in.svg', dest: 'public/social/linkedin.svg' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/644aa40556ce43d922399889_youtube.svg', dest: 'public/social/youtube.svg' },
  
  // Footer/contact icons
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/640f7626815077285806bf4a_location-dot.svg', dest: 'public/icons/location-dot.svg' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/640f762d51d820ee27217ab6_phone.svg', dest: 'public/icons/phone.svg' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/640f761acabb063fe89648bc_envelope.svg', dest: 'public/icons/envelope.svg' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/640f761521fac8470e48c5e0_clock.svg', dest: 'public/icons/clock.svg' },
  
  // Equal housing & accessibility icons
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/6477ba08eb5a0567608b5afc_equalhousing-icon.svg', dest: 'public/icons/equalhousing-icon.svg' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/640f76431488913b06fd5f55_wheelchair.svg', dest: 'public/icons/wheelchair.svg' },
  
  // Section icons (used on homepage)
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/698cf0eeb3c4f3477966c8f0_f6485f4fb4077bd01c5a3ad5c39b40e9_umbrella.svg', dest: 'public/icons/umbrella.svg' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/69b1a5a346de931fbaaa2f23_leadership.svg', dest: 'public/icons/leadership.svg' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/69b1a671c584533697b84ae4_compass-navigation-svgrepo-com.svg', dest: 'public/icons/compass.svg' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/69b1a61cae646b5db7b4cf25_sprout-svgrepo-com.svg', dest: 'public/icons/sprout.svg' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/69b1a2252f2d1e71626ac749_vegetables-salad-svgrepo-com.svg', dest: 'public/icons/vegetables.svg' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/69b1a2c1dc511d1cac36aa4f_eggplant-aubergine-svgrepo-com.svg', dest: 'public/icons/eggplant.svg' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/69b1a2c1e126bbdc055ae26e_broccoli-svgrepo-com%20(1).svg', dest: 'public/icons/broccoli.svg' },
  
  // Resident services icons  
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/698f4f5563bfa17ec2ed43eb_75cb60913503bbd060fc34f6c7a12768_megaphone-tilted.svg', dest: 'public/icons/megaphone.svg' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/698f5594817f2c6a6a8aab88_book.svg', dest: 'public/icons/book.svg' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/698f4dc3ab93dc251d2e28a3_money.svg', dest: 'public/icons/money.svg' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/698f57b953a5c311aa2e7cb1_star-svgrepo-com.svg', dest: 'public/icons/star.svg' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/698f571c600da8900d2b6e98_stars.svg', dest: 'public/icons/stars.svg' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/698ebfdc9536f8ac58d7f189_5fcb4634fc8437b9c7841eb544956c97_handle.svg', dest: 'public/icons/handle.svg' },
  
  // Navigation icons
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/640f7624b9572b6f494977f0_info.svg', dest: 'public/icons/info.svg' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/640f76239acc4b066aca8dd3_house-chimney.svg', dest: 'public/icons/house-chimney.svg' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/640f76287a7b7e40a81e46a8_money-check-dollar.svg', dest: 'public/icons/money-check-dollar.svg' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/640f760c068075273cda7c1f_arrows-turn-right.svg', dest: 'public/icons/arrows-turn-right.svg' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/640f761d1e6d97bab4ae6451_file-lines.svg', dest: 'public/icons/file-lines.svg' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/640f7624699ead715e6e7565_key.svg', dest: 'public/icons/key.svg' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/640f763051d8204420217aea_question.svg', dest: 'public/icons/question.svg' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/640f7610e02d7256b93bacec_building.svg', dest: 'public/icons/building.svg' },
  { url: 'https://cdn.prod.website-files.com/640f408fffa60108ff34f168/640f76332fac75af75f3cf7b_screwdriver-wrench.svg', dest: 'public/icons/screwdriver-wrench.svg' },
  
  // News article images
  { url: 'https://cdn.prod.website-files.com/6413523168d7adac697b91ca/69a44066d0d27cc538db01fd_womens-history-month.png', dest: 'public/news/womens-history-month.png' },
  { url: 'https://cdn.prod.website-files.com/6413523168d7adac697b91ca/69a436e026dd46b079c51b2a_national-social-work-month.svg', dest: 'public/news/national-social-work-month.svg' },
  { url: 'https://cdn.prod.website-files.com/6413523168d7adac697b91ca/69949a6c50cb1689694fa914_jesse-jackson.svg', dest: 'public/news/jesse-jackson.svg' },
  { url: 'https://cdn.prod.website-files.com/6413523168d7adac697b91ca/66438a02712d0e247568ab76_new-board-members-header-sm%402x.png', dest: 'public/news/board-members-sm.png' },
  { url: 'https://cdn.prod.website-files.com/6413523168d7adac697b91ca/66438a007cccc808f6ec2563_new-board-members-header%402x.png', dest: 'public/news/board-members.png' },
  { url: 'https://cdn.prod.website-files.com/6413523168d7adac697b91ca/69900a7d1372d0661b39bb70_presidents-day.svg', dest: 'public/news/presidents-day.svg' },
  { url: 'https://cdn.prod.website-files.com/6413523168d7adac697b91ca/698b8f669394c0322abb5456_black-history-month.png', dest: 'public/news/black-history-month.png' },
  
  // Podcast cover
  { url: 'https://cdn.prod.website-files.com/6413523168d7adac697b91ca/689504f576c04b8425688127_podcast-cover-alt.png', dest: 'public/images/podcast-cover.png' },
  
  // Resident spotlight images
  { url: 'https://cdn.prod.website-files.com/6413523168d7adac697b91ca/69ab0ea10008c1a70b4cb986_Ramon-Suniga-2.jpg', dest: 'public/spotlights/ramon-suniga.jpg' },
  { url: 'https://cdn.prod.website-files.com/6413523168d7adac697b91ca/699f79fb7e8939e5df973eef_Tamiko-Richardson.png', dest: 'public/spotlights/tamiko-richardson.png' },
  { url: 'https://cdn.prod.website-files.com/6413523168d7adac697b91ca/699e24d0703537903714baa6_2025-year-in-review.png', dest: 'public/spotlights/2025-year-in-review.png' },
  { url: 'https://cdn.prod.website-files.com/6413523168d7adac697b91ca/699e25ebc4c9dd456869fc3a_Harvey-Sneed.webp', dest: 'public/spotlights/harvey-sneed.webp' },
  { url: 'https://cdn.prod.website-files.com/6413523168d7adac697b91ca/699e26e1c356cbf877c24ba1_David-Martinez.webp', dest: 'public/spotlights/david-martinez.webp' },
  { url: 'https://cdn.prod.website-files.com/6413523168d7adac697b91ca/699e272a2c97e204c840b565_Terry-Turner.webp', dest: 'public/spotlights/terry-turner.webp' },
];

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const dir = path.dirname(dest);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    
    const protocol = url.startsWith('https') ? https : http;
    protocol.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        return download(res.headers.location, dest).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        console.log(`FAIL [${res.statusCode}]: ${path.basename(dest)}`);
        resolve();
        return;
      }
      const file = fs.createWriteStream(dest);
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log(`OK: ${path.basename(dest)}`);
        resolve();
      });
    }).on('error', (e) => {
      console.log(`ERR: ${path.basename(dest)} - ${e.message}`);
      resolve();
    });
  });
}

async function main() {
  console.log(`Downloading ${downloads.length} assets...`);
  // Download in batches of 5
  for (let i = 0; i < downloads.length; i += 5) {
    const batch = downloads.slice(i, i + 5);
    await Promise.all(batch.map(d => download(d.url, d.dest)));
  }
  console.log('Done!');
}

main();
