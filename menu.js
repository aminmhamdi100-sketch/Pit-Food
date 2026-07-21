/*=====================================
    SHOPPING CART
=====================================*/

// Elements
const cartBtn = document.getElementById("cartBtn");
const closeCartBtn = document.getElementById("closeCart");
const cartOverlay = document.getElementById("cartOverlay");
const shoppingCart = document.getElementById("shoppingCart");

const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");

const subtotalElement = document.getElementById("subtotal");
const taxElement = document.getElementById("tax");
const totalElement = document.getElementById("total");

// Cart Data
let cart = [];

const DELIVERY_PRICE = 3;
const TAX_RATE = 0.10;

/*=====================================
    OPEN / CLOSE CART
=====================================*/

function openCart(){

    console.log("OPEN CART");

    shoppingCart.classList.add("active");

    cartOverlay.classList.add("active");

}

function closeCart() {

    shoppingCart.classList.remove("active");
    cartOverlay.classList.remove("active");

}

// Events
cartBtn.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

cartOverlay.addEventListener("click", closeCart);

/*=====================================
    ADD TO CART
=====================================*/

function addToCart(name, price){


    const existingProduct = cart.find(
        item => item.name === name
    );


    if(existingProduct){


        existingProduct.quantity++;


    }else{


        cart.push({

            name:name,

            price:Number(price),

            quantity:1

        });


    }


    renderCart();

}

/*=====================================
    DISPLAY CART
=====================================*/

function renderCart(){


    cartItems.innerHTML = "";


    // Empty Cart

    if(cart.length === 0){


        cartItems.innerHTML = `

        <div class="empty-cart">

            <i class="fa-solid fa-cart-shopping"></i>

            <h3>
                Your cart is empty
            </h3>

            <p>
                Add your favorite meals to start your order.
            </p>

        </div>

        `;


        updateTotals(0);

        updateCartCount();

        return;

    }



    let subtotal = 0;



    cart.forEach((item,index)=>{


        subtotal += item.price * item.quantity;



        cartItems.innerHTML += `

        <div class="cart-item">


            <div class="cart-product">


                <h4>
                    ${item.name}
                </h4>


                <span>
                    $${item.price.toFixed(2)}
                </span>


            </div>



            <div class="quantity">


                <button onclick="decreaseQuantity(${index})">
                    -
                </button>


                <span>
                    ${item.quantity}
                </span>


                <button onclick="increaseQuantity(${index})">
                    +
                </button>


            </div>


        </div>

        `;


    });



    updateTotals(subtotal);

    updateCartCount();


}


/*=====================================
    CART TOTALS
=====================================*/

function updateTotals(subtotal){


    const tax = subtotal * TAX_RATE;


    const total = subtotal + tax + DELIVERY_PRICE;



    subtotalElement.textContent =
    "$" + subtotal.toFixed(2);



    taxElement.textContent =
    "$" + tax.toFixed(2);



    totalElement.textContent =
    "$" + total.toFixed(2);


}

/*=====================================
    CART COUNT
=====================================*/

function updateCartCount(){


    const count = cart.reduce(

        (total,item)=> total + item.quantity,

        0

    );


    cartCount.textContent = count;


}

/*=====================================
    QUANTITY CONTROLS
=====================================*/


function increaseQuantity(index){


    cart[index].quantity++;


    renderCart();


}



function decreaseQuantity(index){


    if(cart[index].quantity > 1){


        cart[index].quantity--;


    }else{


        cart.splice(index,1);


    }


    renderCart();


}

/*=====================================
    MENU FILTER SYSTEM
=====================================*/


const filterButtons = document.querySelectorAll(".filter-btn");
const products = document.querySelectorAll(".product-card");


filterButtons.forEach(button => {


    button.addEventListener("click",()=>{


        // Remove active class

        filterButtons.forEach(btn=>{

            btn.classList.remove("active");

        });



        // Add active class

        button.classList.add("active");



        const filter = button.dataset.filter;



        products.forEach(product=>{


            const category = product.dataset.category;



            if(filter === "all" || category === filter){


                product.style.display = "block";


                setTimeout(()=>{


                    product.style.opacity = "1";

                    product.style.transform = "translateY(0)";


                },50);



            }else{


                product.style.opacity = "0";

                product.style.transform = "translateY(30px)";



                setTimeout(()=>{


                    product.style.display = "none";


                },300);



            }



        });



    });



});

/*=====================================
    SEARCH SYSTEM
=====================================*/


const searchInput = document.querySelector("#searchInput");


if(searchInput){


    searchInput.addEventListener("input",()=>{


        const value = searchInput.value.toLowerCase();



        products.forEach(product=>{


            const title = product
            .querySelector("h3")
            .textContent
            .toLowerCase();



            if(title.includes(value)){


                product.style.display = "block";


            }else{


                product.style.display = "none";


            }



        });



    });


}

/*=====================================
    FAVORITE SYSTEM
=====================================*/


const favoriteButtons = document.querySelectorAll(".favorite-btn");


favoriteButtons.forEach(button=>{


    button.addEventListener("click",()=>{


        const icon = button.querySelector("i");


        icon.classList.toggle("fa-regular");

        icon.classList.toggle("fa-solid");


        button.classList.toggle("liked");



    });



});

/*=====================================
    PAGE LOADER
=====================================*/


window.addEventListener("load",()=>{


    const loader = document.querySelector(".loader");



    if(loader){


        setTimeout(()=>{


            loader.classList.add("hide");


        },500);



    }



});
/*=====================================
    ORDER MODAL
=====================================*/


const confirmOrderBtn =
document.querySelector(".confirm-order");


const orderModal =
document.getElementById("orderModal");


const orderOverlay =
document.getElementById("orderOverlay");


const closeOrder =
document.getElementById("closeOrder");



confirmOrderBtn.addEventListener("click",()=>{


    if(cart.length === 0){

        alert("Your cart is empty");

        return;

    }


    orderModal.classList.add("active");

    orderOverlay.classList.add("active");


});




function closeOrderModal(){

    orderModal.classList.remove("active");

    orderOverlay.classList.remove("active");

}



closeOrder.addEventListener(
"click",
closeOrderModal
);


orderOverlay.addEventListener(
"click",
closeOrderModal
);
/*=====================================
        DELIVERY MAP
=====================================*/


let map;

let marker;

let selectedLocation = null;



function initMap(){


    map = L.map('map').setView(
        [36.8065,10.1815],
        13
    );


    L.tileLayer(
        'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
        {

            attribution:
            '&copy; OpenStreetMap'

        }

    ).addTo(map);



    map.on("click",function(e){


        const lat = e.latlng.lat;
        const lng = e.latlng.lng;


        setMarker(lat,lng);


    });



}



function setMarker(lat,lng){


    selectedLocation = {

        lat:lat,
        lng:lng

    };



    if(marker){

        marker.setLatLng([lat,lng]);

    }

    else{


        marker = L.marker(
            [lat,lng]
        )
        .addTo(map);


    }



}





/* AUTO LOCATION */


const autoLocation =
document.getElementById("autoLocation");



autoLocation.addEventListener(
"click",
()=>{


    if(navigator.geolocation){


        navigator.geolocation.getCurrentPosition(

            position=>{


                const lat =
                position.coords.latitude;


                const lng =
                position.coords.longitude;



                map.setView(
                    [lat,lng],
                    16
                );


                setMarker(
                    lat,
                    lng
                );


            },


            ()=>{

                alert(
                "Unable to get your location"
                );

            }


        );


    }


});






/* OPEN MAP WHEN MODAL OPENS */


confirmOrderBtn.addEventListener(
"click",
()=>{


    setTimeout(()=>{


        if(!map){

            initMap();

        }


        else{

            map.invalidateSize();

        }


    },300);



});
/*=====================================
        ORDER SUCCESS
=====================================*/


const orderForm =
document.getElementById("orderForm");


const successModal =
document.getElementById("successModal");


const successOverlay =
document.getElementById("successOverlay");


const closeSuccess =
document.getElementById("closeSuccess");





orderForm.addEventListener("submit",(e)=>{


    e.preventDefault();



    // هنا يمكن لاحقا إرسال البيانات للسيرفر


    // إغلاق نافذة الطلب

    orderModal.classList.remove("active");

    orderOverlay.classList.remove("active");



    // إظهار رسالة النجاح

    successModal.classList.add("active");

    successOverlay.classList.add("active");



    // تفريغ السلة

    cart = [];


    renderCart();



    // تحديث العدد

    cartCount.textContent = "0";



});






function closeSuccessModal(){


    successModal.classList.remove("active");

    successOverlay.classList.remove("active");


}



closeSuccess.addEventListener(
"click",
closeSuccessModal
);


successOverlay.addEventListener(
"click",
closeSuccessModal
);