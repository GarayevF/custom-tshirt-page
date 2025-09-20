let frontinput = document.querySelector('input[name="front"]');
let frontimg = document.querySelector(".fileupload.front .img-div img");
let inputdiv = document.querySelector(".fileupload.front .input-div");
let imgdiv = document.querySelector(".fileupload.front .img-div");
let aspectratiobtn = document.querySelector(".fileupload.front .smallbuttons button")

let frontinpwidth = document.querySelector(".fileupload.front .size.width .innerinputdiv input");
let frontinpheight = document.querySelector(".fileupload.front .size.height .innerinputdiv input");

let widthval = 2;
let heightval = 2;
let aspectratio = true;

frontinput.addEventListener("change", function (e) {
  const inputTarget = e.target;
  const file = inputTarget.files[0];

  if (file) {
    const reader = new FileReader();

    reader.addEventListener("load", function (e) {
      const readerTarget = e.target;
      frontimg.src = readerTarget.result;

      let img = new Image();
      img.onload = function () {
        
        widthval = (Number(img.naturalWidth / 300).toFixed(2))
        heightval = (Number(img.naturalHeight / 300).toFixed(2))

        frontinpwidth.value = widthval;
        frontinpheight.value = heightval;

        
        resize() 
      };
      img.src = reader.result;

      if (!inputdiv.classList.contains("displaynone")) {
        inputdiv.classList.add("displaynone");
      }

      if (imgdiv.classList.contains("displaynone")) {
        imgdiv.classList.remove("displaynone");
      }

       
    });

    reader.readAsDataURL(file);
  }
});

let frontwidthupbtn = document.querySelector(".fileupload.front .size.width .innerinputdiv div.up");
let frontwidthdownbtn = document.querySelector(".fileupload.front .size.width .innerinputdiv div.down");

let frontpreserve = true;

frontwidthupbtn.addEventListener("click", function () {
  
  let ratio = parseFloat(heightval) / parseFloat(widthval);

  if (parseFloat(widthval) < 21.5) {
    widthval = parseFloat(widthval) + 0.5;
    if(aspectratio) heightval = widthval * ratio;
  } else {
    widthval = 22;
    if(aspectratio) heightval = widthval * ratio;
  }

  if(heightval > 22){
    heightval = 22;
    widthval = heightval / ratio;
  }

  frontinpwidth.value = parseFloat(widthval).toFixed(2);
  if(aspectratio) frontinpheight.value = parseFloat(heightval).toFixed(2);

  resize()
});

frontwidthdownbtn.addEventListener("click", function () {
  
  let ratio = parseFloat(heightval) / parseFloat(widthval);

  if (parseFloat(widthval) > 1) {
    widthval = parseFloat(widthval) - 0.5;
    if(aspectratio) heightval = widthval * ratio;
  } else {
    widthval = 0.5;
    if(aspectratio) heightval = widthval * ratio;
  }

  if(heightval < 0.5){
    heightval = 0.5;
    widthval = heightval / ratio;
  }

  frontinpwidth.value = parseFloat(widthval).toFixed(2);
  if(aspectratio) frontinpheight.value = parseFloat(heightval).toFixed(2);

  resize()
});

let frontheightupbtn = document.querySelector(".fileupload.front .size.height .innerinputdiv div.up");
let frontheightdownbtn = document.querySelector(".fileupload.front .size.height .innerinputdiv div.down");

frontheightupbtn.addEventListener("click", function () {
  
  let ratio = parseFloat(widthval) / parseFloat(heightval);

  if (parseFloat(heightval) < 21.5) {
    heightval = parseFloat(heightval) + 0.5;
    if(aspectratio) widthval = heightval * ratio;
  } else {
    heightval = 22;
    if(aspectratio) widthval = heightval * ratio;
  }

  if(widthval > 22){
    widthval = 22;
    heightval = widthval / ratio;
  }

  frontinpwidth.value = parseFloat(widthval).toFixed(2);
  frontinpheight.value = parseFloat(heightval).toFixed(2);

  resize()
});

frontheightdownbtn.addEventListener("click", function () {
  
  let ratio = parseFloat(widthval) / parseFloat(heightval);

  if (parseFloat(heightval) > 1) {
    heightval = parseFloat(heightval) - 0.5;
    if(aspectratio) widthval = heightval * ratio;
  } else {
    heightval = 0.5;
    if(aspectratio) widthval = heightval * ratio;
  }

  if(widthval < 0.5){
    widthval = 0.5;
    heightval = widthval / ratio;
  }

  if(aspectratio) frontinpwidth.value = parseFloat(widthval).toFixed(2);
  frontinpheight.value = parseFloat(heightval).toFixed(2);

  resize()
});

frontinpwidth.addEventListener("keyup", function () {
  let ratio = parseFloat(heightval) / parseFloat(widthval);

  if (parseFloat(frontinpwidth.value) < 0.5) {
    frontinpwidth.value = 0.5;
    if(aspectratio) frontinpheight.value = (parseFloat(frontinpwidth.value) * ratio).toFixed(2);
  } else if (parseFloat(frontinpwidth.value) > 22) {
    frontinpwidth.value = 22;
    if(aspectratio) frontinpheight.value = (parseFloat(frontinpwidth.value) * ratio).toFixed(2);
  } else if ( frontinpwidth.value == NaN || frontinpwidth.value == undefined || frontinpwidth.value == "") {
    frontinpwidth.value = 0.5;
    if(aspectratio) frontinpheight.value = (parseFloat(frontinpwidth.value) * ratio).toFixed(2);
  } else {
    if(aspectratio) frontinpheight.value = (parseFloat(frontinpwidth.value) * ratio).toFixed(2);
  }

  if (parseFloat(frontinpwidth.value) * ratio < 0.5) {
    frontinpheight.value = 0.5;
    frontinpwidth.value = (parseFloat(frontinpheight.value) * (parseFloat(widthval) / parseFloat(heightval))).toFixed(2);
  } else if (parseFloat(frontinpwidth.value) * ratio > 22) {
    frontinpheight.value = 22;
    frontinpwidth.value = (parseFloat(frontinpheight.value) * (parseFloat(widthval) / parseFloat(heightval))).toFixed(2);
  }

  

  widthval = parseFloat(frontinpwidth.value).toFixed(2);
  heightval = parseFloat(frontinpheight.value).toFixed(2);

  resize()
});


frontinpheight.addEventListener("keyup", function () {
    let ratio = parseFloat(widthval) / parseFloat(heightval);

    if (parseFloat(frontinpheight.value) < 0.5) {
        frontinpheight.value = 0.5;
        if(aspectratio) frontinpwidth.value = (parseFloat(frontinpheight.value) * ratio).toFixed(2);
    }
    else if (parseFloat(frontinpheight.value) > 22) {
        frontinpheight.value = 22;
        if(aspectratio) frontinpwidth.value = (parseFloat(frontinpheight.value) * ratio).toFixed(2);
    }
    else if (frontinpheight.value == NaN || frontinpheight.value == undefined || frontinpheight.value == "") {
        frontinpheight.value = 0.5;
        if(aspectratio) frontinpwidth.value = (parseFloat(frontinpheight.value) * ratio).toFixed(2);
    }
    else {
        if(aspectratio) frontinpwidth.value = (parseFloat(frontinpheight.value) * ratio).toFixed(2)
    }

    if (parseFloat(frontinpheight.value) * ratio < 0.5) {
        frontinpwidth.value = 0.5;
        frontinpheight.value = (parseFloat(frontinpwidth.value) * (parseFloat(heightval) / parseFloat(widthval))).toFixed(2);
    }
    else if (parseFloat(frontinpheight.value) * ratio > 22) {
        frontinpwidth.value = 22;
        frontinpheight.value = (parseFloat(frontinpwidth.value) * (parseFloat(heightval) / parseFloat(widthval))).toFixed(2);
    }

    

    widthval = parseFloat(frontinpwidth.value).toFixed(2)
    heightval = parseFloat(frontinpheight.value).toFixed(2)

    resize()
})


let uploadagainbtn = document.querySelector(".fileupload.front .uploadagain #uploadagain")

uploadagainbtn.addEventListener("click", function() {
  frontinput.val = ""
  widthval = 2;
  heightval = 2;
  frontinpwidth.value = '';
  frontinpheight.value = '';
  if (inputdiv.classList.contains("displaynone")) {
    inputdiv.classList.remove("displaynone");
  }

  if (!imgdiv.classList.contains("displaynone")) {
    imgdiv.classList.add("displaynone");
  }

  frontimg.src = ""
      
})


aspectratiobtn.addEventListener("click", function() {
  aspectratio = !aspectratio;
  console.log(aspectratio)
  if(aspectratio){

  }

})


function resize(){

  // console.log( (widthval / 29) * 300 )

  // let scaleX = (((widthval * 300) / frontimg.naturalWidth)) / 29;
  // let scaleY = (((heightval * 300) / frontimg.naturalHeight)) / 29;

  // let scaleX = (widthval * (frontimg.naturalWidth / 29)) / frontimg.naturalWidth
  // let scaleY = (heightval * (frontimg.naturalHeight / 29)) / frontimg.naturalHeight

  // frontimg.style.transform = `scale(${scaleX}, ${scaleY})`;

  frontimg.style.width = ((widthval / 29) * 300) + "px"
  frontimg.style.height = ((heightval / 29) * 300) + "px"
}

