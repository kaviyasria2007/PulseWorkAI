import Card from "./Card";

function Watches(){
    return(
        <>
  
        <h1>Watches</h1>
        <div class ="box1">
        <Card name="Casio" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_GlRwTFYgomoGKUghz1S2CMuWdYXbSDGOz4YN1MDjCw&s=10"price="Price:2500"/>
        <Card name="timex" image="https://shop.timexindia.com/cdn/shop/files/TW000Z402_1_865f05c3-2510-439e-9405-2a80696e6cb7.jpg?v=1696593141"price="Price:500"/>
        <Card name="fastrack" image="https://www.fastrack.in/dw/image/v2/BKDD_PRD/on/demandware.static/-/Sites-titan-master-catalog/default/dw2c282af6/images/Fastrack/Catalog/38159NL01_1.jpg?sw=600&sh=600"price="Price:4000"/>
        </div>
        </>
    )
}

export default Watches;