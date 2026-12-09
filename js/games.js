const game1={name:"Fifa23",type:"Football",rating:3,isFavourite:true};
const game2={name:"AO Tennis",type:"Tennis",rating:2,isFavourite:false};
const game3={name:"Elden Ring",type:"Fantasy",rating:4,isFavourite:true};
const game4={name:"Horizon Forbidden West",type:"Adventure",rating:3.5,isFavourite:false};
const game5={name:"Pokemon Legends: Arceus",type:"RPG",rating:4.5,isFavourite:true};
const game6={name:"GTA VI",type:"Open World",rating:4,isFavourite:false};
const game7={name:"Gran Tourismo",type:"Car",rating:2.5,isFavourite:true};
const games = [game1,game2,game3,game4,game5,game6,game7];
//const games=[];

const friendGames=[{name:"Minecraft",type:"Open World",rating:4,isFavourite:true},{name:"Tetris",type:"Puzzle",rating:5,isFavourite:false}]

function gameToString(game){
    return `Name: ${game.name} - Type: ${game.type} - Rating:
            ${game.rating} - Favourite : ${game.isFavourite}`;
}

/*function printAllGames(listOfGames){
    for (game of listOfGames){
        addStatus(gameToString(game));
    }
}*/

/*function printAllGames(listOfGames){
    listOfGames.forEach(game=>addStatus(gameToString(game)));
}*/

function printAllGames(listOfGames){
    /*listOfGames.map(game=>gameToString(game))
               .forEach(gameString => addStatus(gameString));  */

    listOfGames.map(gameToString).forEach(addStatus);
}

/*function getAverage(){
    return (game1.rating + game2.rating + game3.rating + game4.rating + game5.rating + game6.rating + game7.rating)/7;
}*/

/*const getAverage = () => {
    let sum=0;
    for (game of games){
        sum+=game.rating;
    }
    //return sum/games.length;
    return (sum/games.length).toFixed(2);
}*/

const getAverage = () => {
    let sum=0;
    games.forEach(game=>sum+=game.rating);
    //return sum/games.length;
    return (sum/games.length).toFixed(2);
}

const getHighestRatingPer2Games = (first, second) => {
    let result = null;
    if (first.rating > second.rating) {
        result = first;
    } else {
        result = second;
    }
    return result;
}

/*function getHighestRating(){
    if (games.length ===0){
        addStatus("array is empty");
    } else {
        let highest=games[0];
        for (let i=1;i<games.length;i++){
            highest=getHighestRatingPer2Games(highest,games[i]);
        }
        return highest;
    }
     
}*/

function getHighestRating(){
    if (games.length ===0){
        addStatus("array is empty");
    } else {
        let highest=games[0];
        games.slice(1).forEach(game => {
                highest = getHighestRatingPer2Games(highest, game);
        });
        return highest;
    }
     
}

function isFavourite(game){
    return game.isFavourite;
}

/*function printFavouriteGames(){
    for (let game of games){ 
       isFavourite(game)?addStatus(game.name):null;
    }
}*/

function printFavouriteGames(){
    games.filter(game=>isFavourite(game))
         .forEach(game=>addStatus(game.name));

   // games.forEach(game=>isFavourite(game)?addStatus(game.name):null);
}

function printGamesAboveRating(games,minRating){
    games.filter(game=>game.rating>minRating)
         .forEach(game=>addStatus(gameToString(game)));
}

addStatus("<h1>My games</h1>");
addStatus("<h2>All the games in our library</h2>");
const combinedGames=[...games,...friendGames];
printAllGames(combinedGames);

addStatus("<h2>These are all the favourite games in the library</h2>");
printFavouriteGames();

addStatus("<h2>The Statistics of my games</h2>");
addStatus("Average rating : " + getAverage());
let highestRatedGame = getHighestRating();
addStatus(highestRatedGame.name + " is the game with the highest rating: " + highestRatedGame.rating);

addStatus("<h2>My first 2 games are:</h2>");
const [first,second,fifth]=games;
addStatus(first.name);
addStatus(second.name);
addStatus(fifth.name); //still takes the third one!!!

addStatus("<h2>My best friend's games:</h2>");
printAllGames(friendGames);

let minRating=3;
addStatus("<h2>These are all games with rating above "+minRating +" </h2>");
printGamesAboveRating(games,3);