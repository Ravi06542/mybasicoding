let myPromise = new Promise( 
            (resolve, reject) => {
                let success = false;
                if (success) {
                        resolve("Order delivered!");
                } else {
                        reject("Delivery failed.");
                }
            }
        );

        myPromise
            .then(response => console.log(response))
            .catch(error => console.log(error))