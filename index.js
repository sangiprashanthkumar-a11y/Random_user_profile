let userBtn = document.getElementById("userBtn");

let userData = document.getElementById("userData");

userBtn.addEventListener("click", function() {

   userData.innerHTML ="Loding......"

   fetch("https://randomuser.me/api/")

   .then(Response => {

	if(!Response.ok) {
		throw new Error("Api Error")
	}
	return Response.json();
   })

   .then(data =>{

	let user = data.results[0]

	userData.innerHTML =`
	    <h1>${user.name.first} ${user.name.last}</h1>
		<img src="${user.picture.medium}">
	   <p>${user.registered.date}</p>
		<p>${user.email} </p>
		<p>${user.phone} </p>
		<p>$${user.cell}</p>
		<p>${user.registered.age}</p>
	
		

	`
   })
});
