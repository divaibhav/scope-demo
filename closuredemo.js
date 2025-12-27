function createCounter(){
    let count = 0;

    return "ID" + function(){
        count++;
        return count;
    }
}
const counter = createCounter();
console.log(counter());

console.log((createCounter())());
console.log(counter());
console.log(counter());
console.log(counter());
console.log(counter());

