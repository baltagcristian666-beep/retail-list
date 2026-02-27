import {placeholderPropertyObj} from "./properties/placeholderPropertyObj.js"
import {propertyForSaleArr} from "./properties/propertyForSaleArr.js"

function getPropertyHtml(input = placeholderPropertyObj) {
    
    const arr = Array.isArray(input) ? input : [input];
    

        
//const {propertyLocation, priceGBP, roomsM2, comment, image} = arr
//console.log(priceGBP)
const propArr = arr.map(({propertyLocation, priceGBP, roomsM2, comment, image})=>{
   // console.log(prop.roomsM2.reduce((a,c)=> a+c, 0))
    return `<section class="card">
    <img src="/images/${image}">
    <div class="card-right">
        <h2>${propertyLocation}</h2>
        <h3>£${priceGBP}</h3>
        <p>${comment}</p>
        <h3>${roomsM2.reduce((a,c)=> a+c, 0)} m&sup2;</h3>
    </div>
</section> `
}).join("")

//console.log(propArr)
return propArr
}

//getPropertyHtml() 

/***** Modify 👇 by adding an argument to the function call ONLY. *****/
document.getElementById('container').innerHTML = getPropertyHtml()