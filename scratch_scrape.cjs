const fs = require('fs');

fetch('https://jfvegancafe.com/')
  .then(res => res.text())
  .then(html => {
    fs.writeFileSync('jf_scrape.html', html);
    const scripts = html.match(/<script[\s\S]*?<\/script>/gi) || [];
    console.log(scripts.join('\n'));
  });
