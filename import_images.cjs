const https = require('https');
const fs = require('fs');

const downloads = [
  { url: 'https://b.zmtcdn.com/data/pictures/chains/5/20410665/7f84e3633870de231812529383fd1495.jpg', dest: './src/assets/hero.jpg' },
  { url: 'https://b.zmtcdn.com/data/pictures/5/20410665/efdf90c85089afcada467a62b4eb3625.jpg', dest: './src/assets/story.jpg' },
  { url: 'https://b.zmtcdn.com/data/pictures/chains/5/20410665/06f9942937c732982d017e97662d9920.jpg', dest: './src/assets/gallery-food.jpg' },
  { url: 'https://b.zmtcdn.com/data/pictures/chains/5/20410665/243949ebf9d1e260ce5cb1d6a9389f05.jpg', dest: './src/assets/gallery-dessert.jpg' },
  { url: 'https://b.zmtcdn.com/data/pictures/chains/5/20410665/37d3acae0e4c3e40c205150ea465bfde_featured_v2.jpg', dest: './src/assets/experience-ambiance.jpg' }
];

downloads.forEach(d => {
  const file = fs.createWriteStream(d.dest);
  https.get(d.url, {
    headers: { 'User-Agent': 'Mozilla/5.0' }
  }, function(response) {
    response.pipe(file);
    file.on('finish', function() {
      file.close(() => console.log('Downloaded', d.dest));
    });
  }).on('error', function(err) {
    fs.unlink(d.dest);
    console.error('Error downloading', d.dest, err.message);
  });
});
