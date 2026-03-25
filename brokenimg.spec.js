//ts-check
const {test, expect} = require ("@playwright/test");
test ('Find Broken Images', async({page}) =>{
    //navigating the website
    await page.goto ('https://the-internet.herokuapp.com/broken_images')
    //enabling network interceptor
    await page.route('**/*', (route) => {
        route.continue().catch(() => {});
    });
    //evaluating broken images 
    const brokenImages = await page.evaluate(async()=>{
        const images = Array.from(document.querySelectorAll('img'));
        const brokenImagesList = [];
        for (const image of images){
            const response = await fetch(image.src,{method:'HEAD'}).catch(() => null);
            if (!response ||response.status !==200){
                brokenImagesList.push(image.src)
            }
        }
        return brokenImagesList;
    })
    console.log(`Total Broken Images: ${brokenImages.length}`);
    console.log("broken Images Names :");
    for (const src of brokenImages){
        console.log(src)
    }

})