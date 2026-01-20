
import https from 'https';
import http from 'http';

const urls = [
    'https://imagenes.elpais.com/resizer/v2/DYSN52R4XFHSPPQOFAMVAGWNSU.jpg?auth=060760100d3dabf595f81355273079c4895e1a0f1bc5c545aebdf159dd541013&width=1200',
    'https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
    'https://images.pexels.com/photos/18631854/pexels-photo-18631854.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
    'https://images.pexels.com/photos/3662707/pexels-photo-3662707.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
    'https://images.pexels.com/photos/1170986/pexels-photo-1170986.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
    'https://images.pexels.com/photos/3228731/pexels-photo-3228731.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
    'https://images.pexels.com/photos/3831569/pexels-photo-3831569.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
    'https://images.pexels.com/photos/1036622/pexels-photo-1036622.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
    'https://images.pexels.com/photos/15226386/pexels-photo-15226386.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
    'https://images.pexels.com/photos/6936009/pexels-photo-6936009.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
    'https://images.pexels.com/photos/416160/pexels-photo-416160.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
    'https://images.pexels.com/photos/3776833/pexels-photo-3776833.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
    'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
    'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
    'https://images.pexels.com/photos/20787/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
    'https://images.pexels.com/photos/3777920/pexels-photo-3777920.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
    'https://images.pexels.com/photos/18278303/pexels-photo-18278303.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
    'https://static.wikia.nocookie.net/heroes-and-villain/images/4/48/Devy1nq-66bea059-615e-4067-a706-9b1c10f69535.jpg/revision/latest?cb=20231217022350',
    'https://images.pexels.com/photos/1267348/pexels-photo-1267348.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
    'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
    'https://images.pexels.com/photos/2071882/pexels-photo-2071882.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
    'https://images.pexels.com/photos/2467506/pexels-photo-2467506.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
    'https://images.pexels.com/photos/18540626/pexels-photo-18540626.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1',
    'https://static.wikia.nocookie.net/kpop-demon-hunters/images/3/31/Rumi_Portrait.png/revision/latest/scale-to-width-down/1200?cb=20250725045033',
    'https://images.pexels.com/photos/104827/cat-pet-animal-domestic-104827.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=1'
];

async function checkUrl(url) {
    return new Promise((resolve) => {
        const client = url.startsWith('https') ? https : http;
        const req = client.get(url, (res) => {
            resolve({
                url,
                status: res.statusCode >= 200 && res.statusCode < 300 ? 'OK' : 'BROKEN',
                code: res.statusCode,
                contentType: res.headers['content-type']
            });
        });

        req.on('error', (e) => {
            resolve({ url, status: 'ERROR', error: e.message });
        });
    });
}

async function checkAll() {
    console.log('Checking URLs...');
    for (const url of urls) {
        const result = await checkUrl(url);
        // Print everything for better debugging this time, or just non-images
        if (result.status !== 'OK' || !result.contentType?.startsWith('image')) {
            console.log(`[${result.status}] ${result.url}`);
            console.log(`      Code: ${result.code}`);
            console.log(`      Type: ${result.contentType}`);
        }
    }
    console.log('Done.');
}

checkAll();
