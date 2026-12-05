let myPromise = new Promise( 
                (resolve, reject)  =>
                {
                    setTimeout( ()=>{ resolve("Task Complete");   } 
                        , 5000 );
                }
            );

        myPromise
            .then( message => {
                console.log(message);
            })
            .catch(
                error => {
                    console.log(error);
                }
            );