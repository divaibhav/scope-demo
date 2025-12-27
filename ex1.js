// tally counter
// a function to return ID1, ID2 so on

function generateId(){
    let count = 0;

    return function(){
        count++;
        return "ID" + count;
    };
}

const getID = generateId();
console.log(getID());
console.log(getID());
console.log(getID());
console.log(getID());
console.log(getID());
