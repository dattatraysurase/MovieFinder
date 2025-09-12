
let searchinput=document.getElementById("search-input")

let mainsearchbutton=document.getElementById("main-search-button")

const topMovies2025 = [
  "Chhaava",
  "Saiyaara",
  "War 2",
  "Sitaare Zameen Par",
  "Housefull 5",
  "Raid 2",
  "Sikandar",
  "Sky Force",
  "Kesari 2",
  "Jaat"
];







const loadmovie = async (movie) =>{
    try {
          let response = await fetch(`https://www.omdbapi.com/?i=tt3896198&apikey=d1616e41&t=${movie}`)
          let data = await response.json()
          console.log(data)
          return data
    } catch (error) {
        console.log(error)
        return {}
    }
}



mainsearchbutton.addEventListener("click",async()=>{

       let data=  await loadmovie(searchinput.value)
        console.log(data)
        if (data.Response === "False") {
                window.location.href = "./src/result1.html"
        } else {
            // dotSpinner.style.display = "none"
            await localStorage.setItem("movie", JSON.stringify(data))
            window.location.href = "./src/result.html"
            document.title = data.Title
        

        }
    })



