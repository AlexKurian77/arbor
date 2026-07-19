const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });
require('dotenv').config({ path: path.join(__dirname, '../.env') });
const { runHermes } = require('./hermes');

async function test() {
  console.log('Testing Hermes agent...\n');
  
  console.log('--- Test 1: Score a founder ---');
  const result1 = await runHermes('Score the application for founder "abrez-khan" against the current fund thesis.');
  console.log(result1);
  console.log('\n');
}

test().catch(console.error);
