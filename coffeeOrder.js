function processOrder(userName, orderType){
    console.log("preparing your order");
    

    setTimeout(
        ()=>{
            deliverOrder(userName, orderType);
        }, 3000
    );
    
}
function deliverOrder(userName, orderType){
    console.log(userName + ", " + orderType + " is ready");
}
function takeOrder(){
    let userName = prompt("enter your name");
    let orderType = prompt("enter your order like Tea or Coffee");

    if(userName != null && orderType != null){
        processOrder(userName, orderType);
    }
}
takeOrder();
//takeOrder();