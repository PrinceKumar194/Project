var swiper = new Swiper(".mySwiper", {
    loop:true,
      navigation: {
        nextEl: "#next",
        prevEl: "#prev",
      },
});

const cartIcon = document.querySelector('.cart-icon');
const cartTab = document.querySelector('.cart-tab');
const closeBtn = document.querySelector('.close-btn');
const cardList=document.querySelector('.card-list');
const cartList=document.querySelector('.cart-list');
const cartTotal=document.querySelector('.cart-total');
const cartValue=document.querySelector('.cart-value');
const hamburger=document.querySelector('.hamburger');
const mobileMenu=document.querySelector('.mobile-menu');
const bars=document.querySelector('.fa-bars');

cartIcon.addEventListener('click', ()=> cartTab.classList.add('cart-tab-active'));
closeBtn.addEventListener('click', () => cartTab.classList.remove('cart-tab-active'));

hamburger.addEventListener('click',()=>{
  mobileMenu.classList.toggle('mobile-menu-active')
})

hamburger.addEventListener('click',()=>{
  bars.classList.add('fa-xmarks')
})

let productList = [];

let cartProduct=[];

const updateTotal=()=>{
  let totalPrice=0;
  
  let totalQuantity=0;
  document.querySelectorAll('.item').forEach(item=>{

    const quantity=parseFloat(item.querySelector('.quantity-value').textContent);
    const price=parseFloat(item.querySelector('.item-total').textContent.replace('₹',''));
    totalPrice+=price;
    totalQuantity+=quantity;
  });

  cartTotal.innerHTML=`₹${totalPrice}`;
  cartValue.textContent=totalQuantity;
}



const showCards= () =>{
  productList.forEach(product =>{

    const orderCard=document.createElement('div');
    orderCard.classList.add('order-card');

    orderCard.innerHTML =`
       <div class="card-image">
          <img src="${product.image}">
        </div>
        <h4>${product.name}</h4>
        <h4 class="price">${product.price}</h4>
        <a href="#" class="btn card-btn">Add to cart</a>
      `;

      cardList.appendChild(orderCard);


      const cardBtn =orderCard.querySelector('.card-btn');

      cardBtn.addEventListener('click',(e)=>{

       e.preventDefault();

       addToCrt(product);

      });

  });

};

const addToCrt =(product) =>{


  const existingProduct=cartProduct.find(item => item.id === product.id);

  if(existingProduct){
    alert('item already in your cart')
    return;
  }
  cartProduct.push(product);

  let quantity=1;
  let price=parseFloat(product.price.replace('&#8377;',''))



  const cartItem = document.createElement('div');
  cartItem.classList.add('item');

  cartItem.innerHTML=`

      <div class="item-image">
          <img src="${product.image}">

      </div>
      <div class="detail">
        <h4>${product.name}</h4><br>
          <h4 class="item-total">${product.price}</h4>
        </div>

        <div class="button">
            <a href="#" class="quantity-btn minus"><i class="fa-solid fa-minus"></i></a>
                <h4 class="quantity-value">${quantity}</h4>
        <a href="#" class="quantity-btn plus"><i class="fa-solid fa-plus"></i></a>
        </div>
  
  
  `;

  cartList.appendChild(cartItem);
  updateTotal();

  const plusBtn=cartItem.querySelector('.plus');
  const quantityValue=cartItem.querySelector('.quantity-value')
  const itemTotal=cartItem.querySelector('.item-total');
  const minusBtn=cartItem.querySelector('.minus');

  plusBtn.addEventListener('click',(dets)=>{
    dets.preventDefault();
    quantity++;

    quantityValue.textContent=quantity;

    itemTotal.innerHTML=`&#8377;${price*quantity}`;
    updateTotal();
  });

  minusBtn.addEventListener('click',(dets)=>{

    dets.preventDefault();

    if(quantity>1){
      quantity--;
      quantityValue.textContent=quantity;
      itemTotal.innerHTML = `&#8377;${(price * quantity).toFixed(2)}`;
      updateTotal();
    }
    else{
      cartItem.classList.add('slide-out');
      setTimeout(()=>{
        cartItem.remove();
        cartProduct=cartProduct.filter(item => item.id!== product.id);
        updateTotal();
      }, 300)
    }
  
    quantityValue.textContent=quantity;
    itemTotal.innerHTML=`&#8377;${price*quantity}`;

  })


}


const initApp =()=>{
  fetch('products.json').then

  (response => response.json()).then

  (data =>{

    productList=data;
    showCards();

  })
}

initApp();



// login section

const closeTag = document.querySelector('.close-tag');
const signUp = document.querySelector('.sign-up-container');
const signBtn = document.querySelector('#signbtn');

signBtn.addEventListener('click', (e) => {
    e.preventDefault();
    signUp.classList.add('signup-active');
   
});

closeTag.addEventListener('click', () => {
    signUp.classList.remove('signup-active');
    
});


// form validation

const form=document.querySelector('form');

form.addEventListener('submit',(e)=>{

  e.preventDefault();
  if(validateName() && validateEmail() && validatePassword()){
    alert('Form Submitted Successfully.')
    let input = document.querySelectorAll('input');

    input.forEach((int) => {
        if (int.type !== 'submit') {
            int.value = "";
        }
    });
  }



});



function validateName(){

  let name=document.querySelector('#name-box');

  let nameTag=document.querySelector('#name-tag');
  let tagNmae=document.querySelector('#name-tag2');

  name=name.value;

  if(name.length=='0'){
    tagNmae.innerHTML="Name required."
    nameTag.classList.remove('fa-check');
    nameTag.classList.add('fa-xmark')
    return false
  }
  if(!name.match(/^[A-Za-z]*\s{1}[A-Za-z]*$/)){
    tagNmae.innerHTML="Write your full name."
    nameTag.classList.remove('fa-check');
    nameTag.classList.add('fa-xmark')
    return false
  }
  tagNmae.innerHTML="Accepted."
  nameTag.classList.remove('fa-xmark')
  nameTag.classList.add('fa-check');

  return true;
}


function validateEmail(){
  let email=document.querySelector('#email-box');
  let emailTag=document.querySelector('#email-tag');
  let emailTag2=document.querySelector('#email-tag2')

  email=email.value;

  if(email.length=='0'){
    emailTag2.innerHTML="Email required."
    emailTag.classList.remove('fa-check');
    emailTag.classList.add('fa-xmark');
    return false
  }
  if(!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)){
    emailTag2.innerHTML="Enter valid email."
    emailTag.classList.remove('fa-check');
    emailTag.classList.add('fa-xmark'); 
    return false
  }
  emailTag2.innerHTML="Accepted."
  emailTag.classList.add('fa-check');
  emailTag.classList.remove('fa-xmark');
  return true
}


function validatePassword(){
  let pas=document.querySelector('#pas-box');
  let pasTag=document.querySelector('#pas-tag');
  let pasTag2=document.querySelector('#pas-tag2');

  pas=pas.value;

  if(pas.length==0){
    pasTag2.innerHTML="Password required."
    pasTag.classList.remove('fa-check');
    pasTag.classList.add('fa-xmark');
    return false
  }
  if(!pas.match(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$%^&*!]).{8,}$/)){
    pasTag2.innerHTML="Write correct password."
    pasTag.classList.remove('fa-check');
    pasTag.classList.add('fa-xmark');
    return false
  }
  pasTag2.innerHTML="Accepted."
  pasTag.classList.add('fa-check');
  pasTag.classList.remove('fa-xmark');
  return true
}


// Captcha section

let captchaQuestion=[];
const captchaanswer=document.querySelector('#captcha-answer');
const message=document.querySelector('#message');


function showCaptcha(){
  
    const img=document.querySelector('.captcha-box');
    const random=Math.floor(Math.random()*captchaQuestion.length);
    correctAnswer = captchaQuestion[random].answer.toLowerCase();
    img.classList.add('captcha-box')
    

    img.innerHTML=`
    <img src="${captchaQuestion[random].image}">
    `
  
}

function verifyCaptcha(){
  let verify=document.querySelector('.verify');
  verify.addEventListener('click',()=>{
    const userAnswer = captchaanswer.value.trim().toLowerCase();

    const captchaAnswer=document.querySelector('#captcha-answer');

    if(userAnswer === correctAnswer){

        message.style.color = "rgb(3, 248, 3)";
        message.style.fontSize='20px';
        message.style.fontWeight='600'
        message.innerText = "Captcha Verified Successfully";
        captchaAnswer.innerHTML=" ";

    }
    else{

        message.style.color = "red";
        message.style.fontSize='20px';
        message.style.fontWeight='600'
        message.innerText = "Wrong Answer";

        showCaptcha();

        captchaanswer.value = "";
    }
  })
}


function captcha(){
  fetch('captcha.json').then
  
  (response => response.json()).then

  (captchaData =>{
    captchaQuestion=captchaData;
    showCaptcha();
    verifyCaptcha();
  })

  .catch(error => {
    console.error("Error loading captcha:", error);
  });
}

captcha();


// captcha reload


let reload=document.querySelector('#reload');
reload.addEventListener('click',()=>{
  showCaptcha();
})


