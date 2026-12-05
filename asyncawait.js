function wait(ms)
        {
            return new Promise( resolve => setTimeout( resolve , ms )   );
        }

        async function runTask(){
            console.log("Starting task...");
            await wait(3000);
            console.log("Task finished after 3 seconds...");
        }

        runTask();