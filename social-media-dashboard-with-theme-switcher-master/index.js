document.addEventListener('DOMContentLoaded', () => {
    // Referencing
    fetchAPI();
})

function mode(){
  const light = document.querySelector(".light-mode");
const dark = document.querySelector(".Darkmode");
// const toggle = document.querySelector(".toggle");
const body = document.querySelector("body");
const first = document.getElementsByClassName("first-phase");
const second = document.getElementsByClassName("Page-views");
const hope = document.querySelector("h1");
const over = document.querySelector(".overhead")
const ark = document.querySelector(".dark")


light.addEventListener("click",()=>{
  light.style.display="none";
  dark.style.display="flex";
  body.style.backgroundColor="white";
   hope.style.color= "black";
   over.style.color="gray";
   ark.style.color="gray";

  
  
  const firstBox = Array.from(first);

  firstBox.forEach((element) => {
     element.style.backgroundColor = "hsl(225, 100%, 98%)";
     element.style.color = "black"
  });

  const secondBox = Array.from(second);

  secondBox.forEach((element) => {
    element.style.backgroundColor = "hsl(225, 100%, 98%)";
    element.style.color = "black"

  });
  
});


dark.addEventListener("click",()=>{
  dark.style.display="none";
  light.style.display="flex";
   body.style.backgroundColor="hsl(230, 17%, 14%)";
   body.style.Color="blue";
   hope.style.color= "white";
    over.style.color="white";
    ark.style.color="green";
 
  const firstBox = Array.from(first);

  firstBox.forEach((element) => {
     element.style.backgroundColor = "hsl(228, 28%, 20%)";
     element.style.color = "white"
  });

  const secondBox = Array.from(second);

  secondBox.forEach((element) => {
    element.style.backgroundColor = "hsl(228, 28%, 20%)";
    element.style.color = "white"

  });
  console.log(secondBox)
});

}
mode();
const fetchAPI = async () => {
    const url = './data.json';
    const url2 = './datas.json';
    try {
        const api = await fetch(url);
        const responses = await api.json();
        // console.log(responses)
        updateDOM(responses)


        // second api
        const api2 = await fetch(url2);
        const response = await api2.json();
        // console.log(responses)
        updateDOM2(response)


    } catch (error) {
        
    }
}

const updateDOM = (data) => {
    const mainPhase = document.querySelector('.main-phase');

    let HTMLContent = '';
    data.map((eachPhase) => {
         let phase = `
           <article class="first-phase">
       
        <figure class="facebook1">
          <img src="${eachPhase.social}" alt="social-media">
           <p class="name">@nathanf</p>
        </figure>
       
        <h1 class="years">${eachPhase.year}</h1>
        <h4 class="follow">${eachPhase.follows}</h4>
        <figure class="icon1">
          <img src="${eachPhase.icon}" alt="up">
           <p class="Today">
           ${eachPhase.day}
           Today</p>
        </figure>
       
      </article>
        `;

        HTMLContent += phase;
    })
    mainPhase.innerHTML = HTMLContent; 

    function name(){
      const box = document.getElementsByClassName("first-phase");
      const day = document.getElementsByClassName("Today");

      box[2].style.borderTop ="5px solid transparent";
      box[2].style.borderImage="linear-gradient(to right, hsl(37, 97%, 70%), hsl(5, 77%, 71%), hsl(329, 70%, 58%))";
      box[2].style.borderImageSlice ="1";
      box[2].style.borderRadius = "10px 10px 10px 0";
      day[0].style.color = "green";
      day[1].style.color = "green";
      day[2].style.color = "green";

      box[3].style.borderTop="5px solid hsl(348, 97%, 39%)"
      day[3].style.color = "hsl(348, 97%, 39%)";
      
    }
    name();

    
} 


const updateDOM2 = (data2) => {
   const mainViews = document.querySelector('.main-views');

    let HTMLContent2 = '';
    data2.map((eachMain) => {
         let main = `
            <div class="Page-views">
        <div class="views">
          <p class="Page">${eachMain.page}</p>
          <figure class="facebook">
            <img src="${eachMain.media}" alt="">
          </figure>
        </div>
        <div class="bottom-view">
          <p class="number">${eachMain.numb}</p>
          <figure class="icon-up">
            <img src="${eachMain.icon}" alt="">
            <p class="percent">${eachMain.percent}</p>
          </figure>
        </div>
        </div>
        `;

        HTMLContent2 += main;
    })
    mainViews.innerHTML = HTMLContent2; 

   function names(){
       const pert = document.getElementsByClassName("percent")
      pert[2].style.color = "red";
      pert[6].style.color = "red";
      pert[7].style.color = "red";
     
    }
    names();
}

