


const loadData = ()=>{
    try {
           let data = JSON.parse(localStorage.getItem("movie"))
           console.log(data)
           
           return data

         
    } catch (error) {
         console.log(error)
    }
}

 document.addEventListener("DOMContentLoaded",()=>{
    let data = loadData()
      
   let poster = document.getElementById("img")

    let name = document.getElementById("name")
    let rating = document.getElementById("Rating")
    let plot =document.getElementById("plot")
    let actor =document.getElementById("actor")
    let director = document.getElementById("director")
    let writer =document.getElementById("writer")
    let relesed = document.getElementById("relesed")
    let awards = document.getElementById("awards")
    let country =document.getElementById("country")
    let year = document.getElementById("year")




     poster.src = data.Poster
    name.innerText = data.Title
    rating.innerText = data.imdbRating + " ⭐"
    actor.innerText = `Actor : ${data.Actors}`
    director.innerText = `Director : ${data.Director}`
    relesed.innerText = `Released : ${data.Released}`
    writer.innerText = `Writer : ${data.Writer}`
    country.innerText = `Country : ${data.Country}`
    awards.innerText = `Awards : ${data.Awards}`
    year.innerText = `Year : ${data.Year}`
    plot.innerText = data.Plot
 })





   