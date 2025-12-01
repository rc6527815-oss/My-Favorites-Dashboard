const personal = {
    name: "Reshma",
    age: 25,
    city: "Hyderabad"
};
 
const hobbies = ["Reading", "Coding", "Cricket"];
const foods = ["Biryani", "Pizza", "Burger"];
const movies = ["RRR", "Inception", "Bahubali"];
 
function getDashboardDetails() {
    console.log("My Favorites Dashboard");
    console.log("\nPersonal Details:");
    console.log(`Name: ${personal.name}`);
    console.log(`Age: ${personal.age}`);
    console.log(`City: ${personal.city}`);
    console.log("\nHobbies:");
    hobbies.map(hobby => console.log(`${hobby}`));
    console.log("\nFavorite Foods:");
    foods.map(food => console.log(`${food}`));
    console.log("\nFavorite Movies:");
    movies.map(movie => console.log(`${movie}`));
    const dashboardObject = {
        personal,
        hobbies,
        foods,
        movies
    };
    console.log("\nFull Dashboard as JSON:");
    console.log(JSON.stringify(dashboardObject));
}
 
getDashboardDetails();
