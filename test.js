// ════════════════════════════════════════════════════════════════
// UZHAVAN AI — Simple Test Script
// ════════════════════════════════════════════════════════════════

const axios = require('axios');

const API_BASE = 'http://localhost:3005/api';

console.log('\n🌾 UZHAVAN AI — System Test\n');
console.log('═'.repeat(70));

async function testHealthCheck() {
    console.log('\n1️⃣ Testing Health Check...');
    try {
        const response = await axios.get(`${API_BASE}/health`);
        console.log('✓ Health check passed');
        console.log('  Status:', response.data.status);
        console.log('  Version:', response.data.version);
        return true;
    } catch (error) {
        console.log('✗ Health check failed:', error.message);
        return false;
    }
}

async function testQuery() {
    console.log('\n2️⃣ Testing Query Endpoint...');
    try {
        const response = await axios.post(`${API_BASE}/query`, {
            message: 'என் நெல் கதிர் கருகுது என்ன செய்வது?',
            farmerId: 'test_farmer',
            location: 'Thanjavur, Tamil Nadu'
        });
        
        console.log('✓ Query processed successfully');
        console.log('  Processing Time:', response.data.data.processingTime);
        console.log('  Disease:', response.data.data.metadata.disease.top);
        console.log('  Probability:', response.data.data.metadata.disease.probability + '%');
        console.log('  Risk Level:', response.data.data.metadata.disease.riskLevel);
        console.log('  Financial Loss: ₹' + response.data.data.metadata.financial.loss);
        console.log('  Treatment Cost: ₹' + response.data.data.metadata.financial.treatment);
        console.log('  ROI:', response.data.data.metadata.financial.roi + 'x');
        return true;
    } catch (error) {
        console.log('✗ Query test failed:', error.message);
        if (error.response?.data) {
            console.log('  Error details:', error.response.data);
        }
        return false;
    }
}

async function testStats() {
    console.log('\n3️⃣ Testing Statistics Endpoint...');
    try {
        const response = await axios.get(`${API_BASE}/stats`);
        console.log('✓ Statistics retrieved');
        console.log('  Total Farmers:', response.data.data.totalFarmers);
        console.log('  Total Queries:', response.data.data.totalQueries);
        console.log('  Active Regions:', response.data.data.activeRegions);
        return true;
    } catch (error) {
        console.log('✗ Statistics test failed:', error.message);
        return false;
    }
}

async function runTests() {
    console.log('\nMake sure the server is running: npm start\n');
    
    const results = [];
    
    results.push(await testHealthCheck());
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    results.push(await testQuery());
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    results.push(await testStats());
    
    console.log('\n' + '═'.repeat(70));
    console.log('\n📊 Test Results:');
    console.log('  Passed:', results.filter(r => r).length + '/' + results.length);
    console.log('  Failed:', results.filter(r => !r).length + '/' + results.length);
    
    if (results.every(r => r)) {
        console.log('\n✓ All tests passed! System is working correctly.\n');
    } else {
        console.log('\n⚠️ Some tests failed. Please check the errors above.\n');
    }
}

// Run tests
runTests().catch(err => {
    console.error('\n❌ Test suite error:', err.message);
    console.log('\nPlease ensure:');
    console.log('  1. Server is running (npm start)');
    console.log('  2. API keys are configured in .env');
    console.log('  3. Port 3005 is not blocked\n');
});