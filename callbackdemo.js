function callUser(userName, greet1){
    setTimeout( greet1,5000, userName);
}

function greet(userName){
    console.log(userName + " , Welcome");
}

callUser("Vaibhav",greet);

//Take order from user. accept name and orderType from user,
// once order is ready display user name with message order is ready with order type.

// each orederProcessing will take 10 sec to complete