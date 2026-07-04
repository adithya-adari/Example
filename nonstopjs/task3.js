console.log("Adithya")
const a=10;
console.log(a)
//a=20;
{
    const b=20;
    console.log(20);
}
{
    var c=30;
    console.log(c);

}
console.log(c)

    let d=40
    console.log(d)
    d="adithya"
    console.log(d)
    d=23.3232
    console.log(d)
    d=false
    console.log(d)
    let i=0;
    do{
        console.log(i);
        i++;
    } while(i<5)

    console.log("========Array========")

    let arr=[10,"adi",true,45.43,232]
    console.log(arr)
    
    let ad={
        "key":"value",
        "name":"Adithya",
        "ROll no":201,
        "Age":20,
        "City":"Anakapalli"
    }
    for(let  x in  ad){
        console.log(x)
        console.log(ad[x])
    }
    for(let  x in  ad){
        
        console.log(`${x}:${ad[x]}`)
    }