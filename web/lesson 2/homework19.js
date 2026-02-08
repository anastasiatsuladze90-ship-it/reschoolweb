// 1.
let day = 3; 
switch (day) {
    case 1:
        console.log('ორშაბათი');
        break;
    case 2:
        console.log('სამშაბათი');
        break;
    case 3:
        console.log('ოთხშაბათი');
        break;
    case 4:
        console.log('ხუთშაბათი');
        break;
    case 5:
        console.log('პარასკევი');
        break;
    case 6:
        console.log('შაბათი');
        break;
    case 7:
        console.log('კვირა');
        break;
    default:
        console.log('დაწერეთ რიცხვი 1-დან 7-მდე');
}





// 2. 
let sum = 0;
for (let i = 1; i <= 10; i++) {
    sum += i;
}
console.log('ჯამი:', sum);




// 3. 
document.addEventListener("DOMContentLoaded", function() {
    const button = document.createElement("button");
    button.innerText = "შეცვალე ტექსტი";
    document.body.appendChild(button);

    const paragraph = document.createElement("p");
    paragraph.innerText = "ეს არის საწყისი ტექსტი";
    document.body.appendChild(paragraph);

    button.addEventListener("click", function() {
        paragraph.innerText = "ტექსტი შეიცვალა!";
    });
});