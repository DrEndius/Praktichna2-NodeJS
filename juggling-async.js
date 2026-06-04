const http = require('http');

const results = [];
let count = 0;

function getData(index) {
    http.get(process.argv[index + 2], (response) => {
        response.setEncoding('utf8');

        let data = '';

        response.on('data', (chunk) => {
            data += chunk;
        });

        response.on('end', () => {
            results[index] = data;
            count++;

            if (count === 3) {
                results.forEach(result => {
                    console.log(result);
                });
            }
        });
    });
}

for (let i = 0; i < 3; i++) {
    getData(i);
}