const films = [{

    title: "Breaking Bad",

    year: 2008,

    genre: "Crime",

    rating: 9.5,

    seasons: 5,

    duration: 47, // средняя длительность серии в минутах

    finished: true,

    actors: ["Bryan Cranston", "Aaron Paul"],

    country: "USA"

}, 
{

    title: "Game of Thrones",

    year: 2011,

    genre: "Fantasy",

    rating: 9.3,

    seasons: 8,

    duration: 57,

    finished: true,

    actors: ["Emilia Clarke", "Kit Harington"],

    country: "USA"

}, {

    title: "Stranger Things",

    year: 2016,

    genre: "Sci-Fi",

    rating: 8.7,

    seasons: 4,

    duration: 50,

    finished: false,

    actors: ["Millie Bobby Brown", "Finn Wolfhard"],

    country: "USA"

}, {

    title: "The Crown",

    year: 2016,

    genre: "Historical Drama",

    rating: 8.6,

    seasons: 4,

    duration: 58,

    finished: false,

    actors: ["Olivia Colman", "Tobias Menzies"],

    country: "UK"

}, {

    title: "Money Heist",

    year: 2017,

    genre: "Crime",

    rating: 8.3,

    seasons: 5,

    duration: 70,

    finished: true,

    actors: ["Úrsula Corberó", "Álvaro Morte"],

    country: "Spain"

}, {

    title: "The Mandalorian",

    year: 2019,

    genre: "Sci-Fi",

    rating: 8.8,

    seasons: 2,

    duration: 35,

    finished: false,

    actors: ["Pedro Pascal", "Gina Carano"],

    country: "USA"

}, {

    title: "Dark",

    year: 2017,

    genre: "Sci-Fi",

    rating: 8.8,

    seasons: 3,

    duration: 53,

    finished: true,

    actors: ["Louis Hofmann", "Maja Schöne"],

    country: "Germany"

}, {

    title: "The Witcher",

    year: 2019,

    genre: "Fantasy",

    rating: 8.2,

    seasons: 2,

    duration: 60,

    finished: false,

    actors: ["Henry Cavill", "Anya Chalotra"],

    country: "USA"

}, {

    title: "Chernobyl",

    year: 2019,

    genre: "Historical Drama",

    rating: 9.4,

    seasons: 1,

    duration: 70,

    finished: true,

    actors: ["Jared Harris", "Stellan Skarsgård"],

    country: "USA"

}, {

    title: "Friends",

    year: 1994,

    genre: "Comedy",

    rating: 8.9,

    seasons: 10,

    duration: 22,

    finished: true,

    actors: ["Jennifer Aniston", "Courteney Cox"],

    country: "USA"

}];

console.log(films.map(film => film.title + " - рейтинг: " + film.rating));

console.log(films.map(film => film.title + "(" + film.year + ") - " + film.seasons + " сезонов"));

console.log(films.filter(film => film.finished));

console.log(films.find(film => film.seasons > 5));

console.log(films.some(film => film.rating > 9));

console.log(films.every(film => film.year > 2000));

console.log("Средний рейтинг фильмов: " + (films.reduce((prev, current) => prev + current.rating, 0) / films.length).toFixed(2));

console.log(films.sort((a, b) => b.rating - a.rating));
