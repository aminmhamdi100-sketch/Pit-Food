/*=====================================
        CONTACT PAGE SYSTEM
=====================================*/


/*=====================================
        FAQ ACCORDION
=====================================*/

const faqItems = document.querySelectorAll(".faq-item");


faqItems.forEach(item => {


    const question = item.querySelector(".faq-question");


    question.addEventListener("click",()=>{


        // إغلاق باقي الأسئلة
        faqItems.forEach(otherItem=>{

            if(otherItem !== item){

                otherItem.classList.remove("active");

            }

        });


        // فتح السؤال الحالي

        item.classList.toggle("active");


    });


});





/*=====================================
        CONTACT FORM
=====================================*/


const contactForm = document.querySelector("#contactForm");


if(contactForm){


    contactForm.addEventListener("submit",(e)=>{


        e.preventDefault();



        const name =
        document.querySelector("#name").value;



        const email =
        document.querySelector("#email").value;



        const message =
        document.querySelector("#message").value;




        if(
            name.trim()==="" ||
            email.trim()==="" ||
            message.trim()===""
        ){

            showMessage(
                "Please fill all required fields.",
                "error"
            );

            return;

        }




        showMessage(
            "Your message has been sent successfully!",
            "success"
        );



        contactForm.reset();



    });


}





/*=====================================
        MESSAGE ALERT
=====================================*/


function showMessage(text,type){


    const oldMessage =
    document.querySelector(".form-message");


    if(oldMessage){

        oldMessage.remove();

    }



    const message =
    document.createElement("div");


    message.className =
    "form-message " + type;



    message.textContent = text;



    contactForm.appendChild(message);



    setTimeout(()=>{


        message.classList.add("hide");


        setTimeout(()=>{

            message.remove();

        },500);


    },3000);



}