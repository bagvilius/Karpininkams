// scrape-to-csv.js
// Usage: npm install axios cheerio csv-writer
const axios = require('axios');
const cheerio = require('cheerio');
const fs = require('fs');
const path = require('path');
const createCsvWriter = require('csv-writer').createObjectCsvWriter;
const BASE = 'https://almarijas.lt';
const START_URL = 'https://almarijas.lt/zvejybos-reikmenys';
const USER_AGENT = 'karpiu-importer/1.0';
const IMAGES_DIR = path.join(__dirname,'public','images');
const csvWriter = createCsvWriter({ path: path.join(__dirname,'products_import.csv'), header:[
  {id:'title',title:'title'},{id:'price',title:'price'},{id:'category',title:'category'},{id:'stock',title:'stock'},{id:'description',title:'description'},{id:'image',title:'image'}
]});
async function fetch(url){ return (await axios.get(url,{headers:{'User-Agent':USER_AGENT}})).data; }
async function run(){
  const html = await fetch(START_URL);
  const $ = cheerio.load(html);
  const items = [];
  $('.product-grid-item, .product, .product-item').each((i,el)=>{
    const title = $(el).find('.woocommerce-loop-product__title').text().trim() || $(el).find('.product-title').text().trim();
    const href = $(el).find('a').attr('href');
    const img = $(el).find('img').attr('src');
    if(title && href){
      items.push({title,href, image: img? new URL(img, BASE).href : ''});
    }
  });
  const results = [];
  for(const it of items){
    try{
      const page = await fetch(it.href);
      const $p = cheerio.load(page);
      const title = $p('h1.product_title').text().trim() || it.title;
      const desc = $p('.woocommerce-product-details__short-description').text().trim().replace(/\s+/g,' ') || '';
      const price = $p('.woocommerce-Price-amount').first().text().replace(/[^\d,\.]/g,'').replace(',','.') || '0';
      const category = $p('nav.woocommerce-breadcrumb a').last().text().trim() || 'Žvejybos reikmenys';
      const image = $p('.woocommerce-product-gallery img').attr('src') || it.image;
      results.push({ title, price, category, stock:10, description: desc, image });
      console.log('Collected:', title);
    }catch(e){ console.warn('Failed', it.href); }
  }
  if(results.length){ await csvWriter.writeRecords(results); console.log('Wrote products_import.csv'); } else console.log('No results');
}
run();
