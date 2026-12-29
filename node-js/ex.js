function example(name,callback){
    console.log("Hello" + name);
}
callback();

function demo(){
    console.log("Welcome");
}
example("Sri", demo);
