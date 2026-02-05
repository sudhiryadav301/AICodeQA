import http from 'http';

const options = {
    hostname: 'localhost',
    port: 11434,
    path: '/api/tags',
    method: 'GET',
};

const req = http.request(options, (res) => {
    let data = '';

    res.on('data', (chunk) => {
        data += chunk;
    });

    res.on('end', () => {
        try {
            if (res.statusCode !== 200) {
                console.error(`❌ Ollama API Error: Status Code ${res.statusCode}`);
                process.exit(1);
            }

            const parsed = JSON.parse(data);
            const models = parsed.models || [];
            const modelNames = models.map(m => m.name);

            console.log('✅ Ollama Connection Successful');
            console.log('📋 Available Models:', modelNames.join(', '));

            const targetModel = 'llama3.2:latest'; // or just llama3.2
            const hasModel = modelNames.some(n => n.includes('llama3.2'));

            if (hasModel) {
                console.log(`✅ Required Model 'llama3.2' found.`);
                process.exit(0);
            } else {
                console.error(`❌ Required Model 'llama3.2' NOT found.`);
                console.log('Run: ollama pull llama3.2');
                process.exit(1);
            }
        } catch (e) {
            console.error('❌ Failed to parse response:', e.message);
            process.exit(1);
        }
    });
});

req.on('error', (e) => {
    console.error(`❌ Connection Failed: ${e.message}`);
    process.exit(1);
});

req.end();
