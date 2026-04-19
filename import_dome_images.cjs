const https = require('https');
const fs = require('fs');

const downloads = [
  { url: 'https://b.zmtcdn.com/data/pictures/chains/5/20410665/fee6bc65523926080a20b1c94e09fadd.jpeg', dest: './src/assets/galleries/dome-1.jpg' },
  { url: 'https://b.zmtcdn.com/data/pictures/chains/5/20410665/15d33405503e15565a36d35cd5069cf8.jpg', dest: './src/assets/galleries/dome-2.jpg' },
  { url: 'https://b.zmtcdn.com/data/pictures/chains/5/20410665/709b63b8e83e09d025c9b1bb6e61852f.jpeg', dest: './src/assets/galleries/dome-3.jpg' },
  { url: 'https://b.zmtcdn.com/data/pictures/5/20410665/943b29abb05bcb5e810657013066f9fb.jpg', dest: './src/assets/galleries/dome-4.jpg' },
  { url: 'https://b.zmtcdn.com/data/pictures/5/20410665/19467b8b2ed66040768fe134deb37440.jpg', dest: './src/assets/galleries/dome-5.jpg' },
  { url: 'https://b.zmtcdn.com/data/pictures/5/20410665/04b8da537e618a9130038a938ccbc406.jpeg', dest: './src/assets/galleries/dome-6.jpg' },
  { url: 'https://b.zmtcdn.com/data/pictures/5/20410665/65d45c9663984255a718b32fbb6d11f6.jpg', dest: './src/assets/galleries/dome-7.jpg' },
  { url: 'https://b.zmtcdn.com/data/pictures/5/20410665/051ff582f8da807d6cc06e102dae6fe9.jpeg', dest: './src/assets/galleries/dome-8.jpg' },
  { url: 'https://b.zmtcdn.com/data/pictures/5/20410665/adeb500dd5095310e983bd5a4d0bf46c.jpeg', dest: './src/assets/galleries/dome-9.jpg' },
  { url: 'https://b.zmtcdn.com/data/pictures/chains/5/20410665/ff75432b2a00dfeb082303930747aa4a.jpeg', dest: './src/assets/galleries/dome-10.jpg' }
];

downloads.forEach(d => {
  const file = fs.createWriteStream(d.dest);
  https.get(d.url, {
    headers: { 'User-Agent': 'Mozilla/5.0' }
  }, function(response) {
    if(response.statusCode === 200) {
        response.pipe(file);
        file.on('finish', function() {
          file.close(() => console.log('Downloaded', d.dest));
        });
    } else {
        console.error('Failed to download', d.dest, 'status', response.statusCode);
    }
  }).on('error', function(err) {
    fs.unlink(d.dest);
    console.error('Error downloading', d.dest, err.message);
  });
});
