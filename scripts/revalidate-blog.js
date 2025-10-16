#!/usr/bin/env node

const https = require('https');
const http = require('http');

const REVALIDATE_SECRET = process.env.REVALIDATE_SECRET;
const BASE_URL = process.env.VERCEL_URL 
  ? `https://${process.env.VERCEL_URL}` 
  : 'http://localhost:3000';

if (!REVALIDATE_SECRET) {
  console.error('❌ REVALIDATE_SECRET environment variable is required');
  process.exit(1);
}

const slug = process.argv[2];
const endpoint = `/api/revalidate?secret=${REVALIDATE_SECRET}`;

const url = `${BASE_URL}${endpoint}`;
const client = url.startsWith('https://') ? https : http;

console.log(`🔄 Revalidating all content cache...`);

const req = client.request(url, { method: 'POST' }, (res) => {
  let data = '';
  
  res.on('data', (chunk) => data += chunk);
  res.on('end', () => {
    if (res.statusCode === 200) {
      console.log('✅ All content cache revalidated successfully!');
    } else {
      console.error(`❌ Failed to revalidate content cache. Status: ${res.statusCode}`);
    }
  });
});

req.on('error', (error) => {
  console.error('❌ Error revalidating content cache:', error.message);
});

req.end();
