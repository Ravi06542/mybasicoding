function pizza (name, callback){
    console.log("your pizza is ready", name);
    callback();
}

function callMe(){
    console.log("Thanks for calling...");
}

function dontcallMe(){
    console.log("Delivery at door step...");
}

pizza ("Medium", callMe)
pizza ("Large", dontcallMe)