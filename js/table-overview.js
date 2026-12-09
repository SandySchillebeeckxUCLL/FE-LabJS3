const game1={name:"Fifa23",type:"Football",rating:3,isFavourite:true};
const game2={name:"AO Tennis",type:"Tennis",rating:2,isFavourite:false};
const game3={name:"Elden Ring",type:"Fantasy",rating:4,isFavourite:true};
const game4={name:"Horizon Forbidden West",type:"Adventure",rating:3.5,isFavourite:false};
const game5={name:"Pokemon Legends: Arceus",type:"RPG",rating:4.5,isFavourite:true};
const game6={name:"GTA VI",type:"Open World",rating:4,isFavourite:false};
const game7={name:"Gran Tourismo",type:"Car",rating:2.5,isFavourite:true};
let games = [game1,game2,game3,game4,game5,game6,game7];

function gameToString(game){
    return `Name: ${game.name} - Type: ${game.type} - Rating:
            ${game.rating} - Favourite : ${game.isFavourite}`;
}

const mainElement = document.getElementById("main");
const divElement = document.createElement("div");
mainElement.appendChild(divElement);
divElement.setAttribute("id","status");
//divElement.innerHTML="<h3>Status</h3>";
const h3 = document.createElement("h3");
divElement.appendChild(h3);
h3.innerText="Status";


const renderGames = (gamesArray,filterFunction) => {

    const tableBody = document.getElementById("my-games-table-body");
    const divStatus = document.getElementById("status");
    const divParagraph = document.createElement("p");
    divStatus.appendChild(divParagraph);

    tableBody.innerHTML="";

    /*if (filterFunction !== undefined){
        console.log("called filtering");
        gamesArray=gamesArray.filter(filterFunction);
        console.log("number of items filtered: " + gamesArray.length);
    } */

     gamesArray
        .filter((filterFunction !== undefined)?filterFunction:()=>true)
       .forEach( (game) => {
         const tableRow = document.createElement("tr");
         tableBody.appendChild(tableRow);
         tableRow.appendChild(document.createElement("td")).textContent=game.name;
         tableRow.appendChild(document.createElement("td")).textContent=game.type;
         tableRow.appendChild(document.createElement("td")).textContent=game.rating;
        
         tableRow.addEventListener("click", () => {
              divParagraph.innerHTML=gameToString(game);
         });
      
      
        }

    );
};

renderGames(games);

document.getElementById("favButton")
        .addEventListener("click",()=>{
            console.log("button favourites clicked");
            renderGames(games,game=>game.isFavourite);
        });

 document.getElementById("allButton")
        .addEventListener("click",()=>{
            renderGames(games);
        });

const ratingInput = document.getElementById("rating-input");
ratingInput.addEventListener("input",()=>{
    let ratingVal= Number(ratingInput.value);
    console.log("value passed is: " + ratingVal)
    renderGames(games,game=>game.rating>=ratingVal);
});

const divStatus = document.getElementById("status");
divStatus.addEventListener("mouseover", () => {
      divStatus.setAttribute("style","background-color:#F00");
  }
);
divStatus.addEventListener("mouseout", () => {
      divStatus.removeAttribute("style");
  }
);

const h2Title = document.querySelector("h2");
h2Title.addEventListener("click", () => {
      let randomNumber = Math.floor(Math.random() * 361);     
      //h2Title.setAttribute("style", "color:hsl("+randomNumber+", 100%, 50%)" );
      h2Title.style.color="hsl("+randomNumber+", 100%, 50%)";

});




