const uploadConfigs = {
  frontleftchest: { baseWidth: 30, min: 2, max: 7 },
  frontcenter: { baseWidth: 34, min: 3, max: 12 },
  back: { baseWidth: 32, min: 3, max: 12 },
  rightsleeve: { baseWidth: 30, min: 2, max: 6 },
  leftsleeve: { baseWidth: 30, min: 2, max: 6 }
};

let checkoutItems = []
let quantity = 10

document.querySelectorAll(".location input").forEach(item => {
    item.addEventListener("change", function(){

        if(item.checked){
            if(document.querySelector(`.fileupload[data-key="${item.getAttribute("data-target")}"`).classList.contains("displaynone")){
                document.querySelector(`.fileupload[data-key="${item.getAttribute("data-target")}"`).classList.remove("displaynone")
            }
        }else{
            if(!document.querySelector(`.fileupload[data-key="${item.getAttribute("data-target")}"`).classList.contains("displaynone")){
                document.querySelector(`.fileupload[data-key="${item.getAttribute("data-target")}"`).classList.add("displaynone")
            }
        }

        
    })
})


document.querySelectorAll(".fileupload").forEach(setupUploader);

function setupUploader(container) {

    const key = container.dataset.key;
    const config = uploadConfigs[key] || { baseWidth: 29 };

    const baseWidth = config.baseWidth;
    const minSize = config.min;
    const maxSize = config.max;

    const input = container.querySelector('input[type="file"]');
    const img = container.querySelector(".img-div img");
    const inputDiv = container.querySelector(".input-div");
    const imgDiv = container.querySelector(".img-div");
    const widthInput = container.querySelector(".size.width .innerinputdiv input");
    const heightInput = container.querySelector(".size.height .innerinputdiv input");
    const widthUpBtn = container.querySelector(".size.width .innerinputdiv .up");
    const widthDownBtn = container.querySelector(".size.width .innerinputdiv .down");
    const heightUpBtn = container.querySelector(".size.height .innerinputdiv .up");
    const heightDownBtn = container.querySelector(".size.height .innerinputdiv .down");
    const uploadAgainBtn = container.querySelector(".uploadagain #uploadagain");
    const aspectBtn = container.querySelector(".smallbuttons button");
    const deletebtn = container.querySelector(".uploadagain")

    let widthVal = minSize;
    let heightVal = minSize;
    let aspectRatio = true;

    function resize() {
        img.style.width = ((widthVal / baseWidth) * 300) + "px";
        img.style.height = ((heightVal / baseWidth) * 300) + "px";
    }

    input.addEventListener("change", function (e) {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = function (e) {
        img.src = e.target.result;
        let tempImg = new Image();
        tempImg.onload = function () {
            widthVal = (tempImg.naturalWidth / 300).toFixed(2);
            heightVal = (tempImg.naturalHeight / 300).toFixed(2);

            if(widthVal < minSize || heightVal < minSize){
                if(widthVal < heightVal){
                    let ratio = parseFloat(heightVal) / parseFloat(widthVal);
                    widthVal = minSize;
                    heightVal = minSize * ratio;
                }else{
                    let ratio = parseFloat(widthVal) / parseFloat(heightVal);
                    heightVal = minSize;
                    widthVal = minSize * ratio
                }
            }else if(widthVal > maxSize || heightVal > maxSize){
                if(widthVal > heightVal){
                    let ratio = parseFloat(heightVal) / parseFloat(widthVal);
                    widthVal = maxSize;
                    heightVal = maxSize * ratio;
                }else{
                    let ratio = parseFloat(widthVal) / parseFloat(heightVal);
                    heightVal = maxSize;
                    widthVal = maxSize * ratio
                }
            }

            widthInput.value = Number(widthVal).toFixed(2);
            heightInput.value = Number(heightVal).toFixed(2);
            
            resize();

            if(deletebtn.classList.contains("removed")){
                deletebtn.classList.remove("removed")
            }
        };
        tempImg.src = reader.result;

        inputDiv.classList.add("displaynone");
        imgDiv.classList.remove("displaynone");
        };

        reader.readAsDataURL(file);
    });

    widthUpBtn.addEventListener("click", function () {
        let ratio = parseFloat(heightVal) / parseFloat(widthVal);
        widthVal = Math.min(maxSize, parseFloat(widthVal) + 0.5);
        if (aspectRatio) heightVal = widthVal * ratio;
        widthInput.value = Number(widthVal).toFixed(2);
        heightInput.value = Number(heightVal).toFixed(2);

        if(aspectRatio){
            if (parseFloat(widthInput.value) * ratio < minSize) {
                heightInput.value = minSize;
                widthInput.value = (parseFloat(heightInput.value) * (parseFloat(widthVal) / parseFloat(heightVal))).toFixed(2);
            } else if (parseFloat(widthInput.value) * ratio > maxSize) {
                heightInput.value = maxSize;
                widthInput.value = (parseFloat(heightInput.value) * (parseFloat(widthVal) / parseFloat(heightVal))).toFixed(2);
            }
        }
        

        widthVal = parseFloat(widthInput.value).toFixed(2);
        heightVal = parseFloat(heightInput.value).toFixed(2);

        resize();
    });

    widthDownBtn.addEventListener("click", function () {
        let ratio = parseFloat(heightVal) / parseFloat(widthVal);
        widthVal = Math.max(minSize, parseFloat(widthVal) - 0.5);
        if (aspectRatio) heightVal = widthVal * ratio;
        widthInput.value = Number(widthVal).toFixed(2);
        heightInput.value = Number(heightVal).toFixed(2);

        if(aspectRatio){
            if (parseFloat(widthInput.value) * ratio < minSize) {
                heightInput.value = minSize;
                widthInput.value = (parseFloat(heightInput.value) * (parseFloat(widthVal) / parseFloat(heightVal))).toFixed(2);
            } else if (parseFloat(widthInput.value) * ratio > maxSize) {
                heightInput.value = maxSize;
                widthInput.value = (parseFloat(heightInput.value) * (parseFloat(widthVal) / parseFloat(heightVal))).toFixed(2);
            }
        }

        widthVal = parseFloat(widthInput.value).toFixed(2);
        heightVal = parseFloat(heightInput.value).toFixed(2);

        resize();
    });

    heightUpBtn.addEventListener("click", function () {
        let ratio = parseFloat(widthVal) / parseFloat(heightVal);
        heightVal = Math.min(maxSize, parseFloat(heightVal) + 0.5);
        if (aspectRatio) widthVal = heightVal * ratio;
        widthInput.value = Number(widthVal).toFixed(2);
        heightInput.value = Number(heightVal).toFixed(2);

        if(aspectRatio){
            if (parseFloat(heightInput.value) * ratio < minSize) {
                widthInput.value = minSize;
                heightInput.value = (parseFloat(widthInput.value) * (parseFloat(heightVal) / parseFloat(widthVal))).toFixed(2);
            }
            else if (parseFloat(heightInput.value) * ratio > maxSize) {
                widthInput.value = maxSize;
                heightInput.value = (parseFloat(widthInput.value) * (parseFloat(heightVal) / parseFloat(widthVal))).toFixed(2);
            }
        }

        widthVal = parseFloat(widthInput.value).toFixed(2);
        heightVal = parseFloat(heightInput.value).toFixed(2);

        resize();
    });

    heightDownBtn.addEventListener("click", function () {
        let ratio = parseFloat(widthVal) / parseFloat(heightVal);
        heightVal = Math.max(minSize, parseFloat(heightVal) - 0.5);
        if (aspectRatio) widthVal = heightVal * ratio;
        widthInput.value = Number(widthVal).toFixed(2);
        heightInput.value = Number(heightVal).toFixed(2);

        if(aspectRatio){
            if (parseFloat(heightInput.value) * ratio < minSize) {
                widthInput.value = minSize;
                heightInput.value = (parseFloat(widthInput.value) * (parseFloat(heightVal) / parseFloat(widthVal))).toFixed(2);
            }
            else if (parseFloat(heightInput.value) * ratio > maxSize) {
                widthInput.value = maxSize;
                heightInput.value = (parseFloat(widthInput.value) * (parseFloat(heightVal) / parseFloat(widthVal))).toFixed(2);
            }
        }

        widthVal = parseFloat(widthInput.value).toFixed(2);
        heightVal = parseFloat(heightInput.value).toFixed(2);

        resize();
    });

    widthInput.addEventListener("change", function () {
        let ratio = parseFloat(heightVal) / parseFloat(widthVal);

        if (parseFloat(widthInput.value) < minSize) {
            widthInput.value = minSize;
            if(aspectRatio) heightInput.value = (parseFloat(widthInput.value) * ratio).toFixed(2);
        } else if (parseFloat(widthInput.value) > maxSize) {
            widthInput.value = maxSize;
            if(aspectRatio) heightInput.value = (parseFloat(widthInput.value) * ratio).toFixed(2);
        } else if ( widthInput.value == NaN || widthInput.value == undefined || widthInput.value == "") {
            widthInput.value = minSize;
            if(aspectRatio) heightInput.value = (parseFloat(widthInput.value) * ratio).toFixed(2);
        } else {
            if(aspectRatio) heightInput.value = (parseFloat(widthInput.value) * ratio).toFixed(2);
        }

        if(aspectRatio){
            if (parseFloat(widthInput.value) * ratio < minSize) {
                heightInput.value = minSize;
                widthInput.value = (parseFloat(heightInput.value) * (parseFloat(widthVal) / parseFloat(heightVal))).toFixed(2);
            } else if (parseFloat(widthInput.value) * ratio > maxSize) {
                heightInput.value = maxSize;
                widthInput.value = (parseFloat(heightInput.value) * (parseFloat(widthVal) / parseFloat(heightVal))).toFixed(2);
            }
        }

        

        widthVal = parseFloat(widthInput.value).toFixed(2);
        heightVal = parseFloat(heightInput.value).toFixed(2);

        resize()
    });

    heightInput.addEventListener("change", function () {
        let ratio = parseFloat(widthVal) / parseFloat(heightVal);

        if (parseFloat(heightInput.value) < minSize) {
            heightInput.value = minSize;
            if(aspectRatio) widthInput.value = (parseFloat(heightInput.value) * ratio).toFixed(2);
        }
        else if (parseFloat(heightInput.value) > maxSize) {
            heightInput.value = maxSize;
            if(aspectRatio) widthInput.value = (parseFloat(heightInput.value) * ratio).toFixed(2);
        }
        else if (heightInput.value == NaN || heightInput.value == undefined || heightInput.value == "") {
            heightInput.value = minSize;
            if(aspectRatio) widthInput.value = (parseFloat(heightInput.value) * ratio).toFixed(2);
        }
        else {
            if(aspectRatio) widthInput.value = (parseFloat(heightInput.value) * ratio).toFixed(2)
        }

        if(aspectRatio){
            if (parseFloat(heightInput.value) * ratio < minSize) {
                widthInput.value = minSize;
                heightInput.value = (parseFloat(widthInput.value) * (parseFloat(heightVal) / parseFloat(widthVal))).toFixed(2);
            }
            else if (parseFloat(heightInput.value) * ratio > maxSize) {
                widthInput.value = maxSize;
                heightInput.value = (parseFloat(widthInput.value) * (parseFloat(heightVal) / parseFloat(widthVal))).toFixed(2);
            }
        }

        

        widthVal = parseFloat(widthInput.value).toFixed(2)
        heightVal = parseFloat(heightInput.value).toFixed(2)

        resize()
    });

    uploadAgainBtn.addEventListener("click", function () {
        input.value = "";
        widthVal = minSize;
        heightVal = minSize;
        widthInput.value = "";
        heightInput.value = "";

        if(inputDiv.classList.contains("displaynone")){
            inputDiv.classList.remove("displaynone");
        }
        
        if(!imgDiv.classList.contains("displaynone")){
            imgDiv.classList.add("displaynone");
        }
        
        
        
        img.src = "";

        if(!deletebtn.classList.contains("removed")){
            deletebtn.classList.add("removed")
        }
        
    });

    aspectBtn.addEventListener("click", function () {
        aspectRatio = !aspectRatio;
        let preserveicon = container.querySelector(".smallbuttons button img");
        if(aspectRatio) preserveicon.src = "padlock.png"
        else preserveicon.src = "padlock-unlock.png"
    });
}


document.querySelectorAll(".calculate:not(quantity-input)").forEach(input => {
    input.addEventListener("change", function() {
        getCheckoutItems()        
    })
})

function getCheckoutItems(){
    checkoutItems = []
    document.querySelectorAll(".calculate:not(quantity-input):checked").forEach(input => {
        let price = input.getAttribute("data-price")
        let title = input.getAttribute("data-title")

        checkoutItems.push({"title":title, "price":price})
    })
    
    document.querySelector(".receipt-items").innerHTML = ""

    checkoutItems.forEach(item => {
        
        let checkoutDiv = document.createElement("div")
        checkoutDiv.classList.add("item")

        let checkoutSpanLeft = document.createElement("span")
        checkoutSpanLeft.innerHTML = item.title + " x " + quantity

        let checkoutSpanRight = document.createElement("span")
        checkoutSpanRight.innerHTML = "$" + item.price*quantity

        checkoutDiv.appendChild(checkoutSpanLeft)
        checkoutDiv.appendChild(checkoutSpanRight)

        document.querySelector(".receipt-items").appendChild(checkoutDiv)

    });

    let totalPrice = checkoutItems.reduce((accumulator, currentValue) => {
        return accumulator + Number(currentValue.price*quantity);
    }, 0);

    document.querySelector(".receipt .receipt-total .total span:last-child").innerHTML = "$" + totalPrice
}

let quantityInput = document.querySelector("#quantity-input")
let quantityIncreaseBtn = document.querySelector(".quantity .increase-btn")
let quantityDecreaseBtn = document.querySelector(".quantity .decrease-btn")

quantityIncreaseBtn.addEventListener("click", function(){
    let quantityVal = Number(quantityInput.value) + 1
    quantityInput.value = quantityVal
    quantity = quantityVal
    getCheckoutItems()
})

quantityDecreaseBtn.addEventListener("click", function(){
    if(Number(quantityInput.value) > 10){
        let quantityVal = Number(quantityInput.value) - 1
        quantityInput.value = quantityVal
        quantity = quantityVal
        getCheckoutItems()
    }
})

getCheckoutItems()