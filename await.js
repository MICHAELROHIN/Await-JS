function fetchData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            
            const success = true;

            if (success) {
                resolve("Data fetched successfully");
            } else {
                reject("Error: Unable to fetch data");
            }
        }, 2000); 
    });
}

async function getData() {
    try {
        console.log("Fetching data...");

        const message = await fetchData();

        console.log(message);

    } catch (error) {
        console.log(error);
    }
}

getData();
