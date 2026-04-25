async function searchMovie(){
let query=document.getElementById("search").value;
let res=await fetch(`https://www.omdbapi.com/?s=${query}&apikey=YOUR_API_KEY`);
let data=await res.json();

let moviesDiv=document.getElementById("movies");
moviesDiv.innerHTML="";

data.Search.forEach(m=>{
moviesDiv.innerHTML+=`
<div class="card">
<img src="${m.Poster}">
<h3>${m.Title}</h3>
<p>${m.Year}</p>
</div>`;
});
}
