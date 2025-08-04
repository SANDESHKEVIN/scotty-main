// NOTE: The variable "shirts" is defined in the shirts.js file as the full list of shirt offerings
//       You can access this variable here, and should use this variable here to build your webpages
 let initProducts = () => {
let shirtsHTML = '';

shirts.forEach((shirt) => {
    const colorCount = Object.keys(shirt.colors).length;
    shirtsHTML += `
    <div class="setup-box-img">
        <button class="img-front" data-see-id="${shirt.name}">
            <img src="${shirt.colors.white.front}" class="shirts-img">
        </button>
        <div class="desSetup">
            <p class="Tag">${shirt.name}</p>
            <p class="coloNum">Available in ${colorCount} Colours</p>
        </div>
        <div class="bottom-button-setup">
            <button class="quickButton" data-quick-id="${shirt.name}">Quick View</button>
            <button class="seeButton" data-see-id="${shirt.name}">See Page</button>
        </div>

        </div>`
});

 

document.querySelector('.whole-setup').innerHTML = shirtsHTML;

document.querySelectorAll('.quickButton').forEach((quickButton)=>{
    quickButton.addEventListener('click',() => {
        const name = quickButton.dataset.quickId
        console.log(name);
        showDetails(name);
        window.scrollTo({top: document.body.scrollHeight, behavior: 'smooth'});
        });
});


function showDetails(name){
        const item = shirts.find((item) => 
            item.name === name 
        );
        if (item){
            document.querySelector('.product-quickview').innerHTML =
            `<div class="setQuick">
    <div class="quickSetImg">
    <img src="${item.colors.white.front}" class="quickImg">
    <img src="${item.colors.white.back}" class="quickImg">
    </div>
    <div class="desQuick">
    <h4>${item.name}</h4>
    <p class="price">${item.price}</p>
    <p class="descriptionView">${item.description}</p>
    <button class="quickClose">Close</button>
    </div>
</div>`
        document.querySelector('.quickClose').addEventListener('click' ,()=>{
        document.querySelector('.product-quickview').innerHTML = '';
        window.scrollTo({top: 0, behavior:'smooth'});
        });

}}



 document.querySelectorAll('.seeButton').forEach((seeButton)=>{
    seeButton.addEventListener('click',() => {
        const details = seeButton.dataset.seeId
        seePage(details);
        
    });

});

 document.querySelectorAll('.img-front').forEach((imgbutt)=>{
    imgbutt.addEventListener('click',() => {
        const details = imgbutt.dataset.seeId
        seePage(details);
        
    });

});




   function seePage(details){
 
    const item = shirts.find((item) => 
            item.name === details
        );
           shirts.forEach((shirt) => {
    const colorCount = Object.keys(shirt.colors).length;
    console.log(colorCount);
});
        if (item){
            const element = `
            <p class="topName" >${item.name}</p>
    <div class="setdetails"><div class = "imgDetails-js">
      <img src="${item.colors.white.front}"></div>
      <div class="button-with-details">
        <p class="price-details">${item.price}</p>
        <p class="dex-details">${item.description}</p>
        <p class="side">
        </p>
        <p class="Color">Color:
          <button class="white color-button" data-name-id="${item.name}"   data-color="white">White</button>
          <button class="blue color-button" data-name-id="${item.name}" data-color-id="${item.name}" data-color="blue">Blue</button>
          <button class="green color-button" data-name-id="${item.name}" data-color="green">Green</button>
          <button class="yellow color-button" data-name-id="${item.name}" data-color="yellow">Yellow</button>
          <button class="red color-button" data-name-id="${item.name}" data-color="red">Red</button>
          <button class="pink color-button" data-name-id="${item.name}"   data-color="pink">Pink</button>
        </p>
      </div>
    </div>
`   ;
     localStorage.setItem('savedContent', element);
     window.open('details.html','_blank');


} }



}
let initDetails = () => {

   const savedContent = localStorage.getItem('savedContent');
   document.querySelector('.details-products').innerHTML += savedContent ;



document.querySelectorAll('.color-button').forEach(button => {
    button.addEventListener('click', () => {
        const color = button.dataset.color;
        const nameid = button.dataset.nameId;
        
        document.querySelector('.side').innerHTML = `
        <div>Side:
          <button class="front-button" data-name-id="${nameid}">Front</button>
          <button class="back-button" data-name-id="${nameid}">Back</button>
        </div>`
        getcolor(color, nameid);
        document.querySelector('.back-button').addEventListener('click',() => {
           backButton(color, nameid);
});
       document.querySelector('.front-button').addEventListener('click',() => {
           getcolor(color, nameid);
});
    });
});




function getcolor(color, nameid) {
    const item = shirts.find((item) => item.name === nameid);

    if (item && item.colors[color] ) {
        document.querySelector('.imgDetails-js').innerHTML = 
            `<img src="${item.colors[color].front}">` 
    }else {
        alert('Shirt not designed yet with color : ' + color)
    } 
}




function backButton(color, nameid){
    const item = shirts.find((item) => item.name === nameid);

    if (item) {
        document.querySelector('.imgDetails-js').innerHTML = 
            `<img src="${item.colors[color].back}">` 
    }
}










}

    