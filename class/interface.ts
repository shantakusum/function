interface fly{
    speak() : void
    swim(): void
}
class Duck implements fly{
    speak(){
        console.log("swemming...");
    }
    swim(){
        console.log("speaking........");
    }
}
const v1 = new Duck();
v1.speak();