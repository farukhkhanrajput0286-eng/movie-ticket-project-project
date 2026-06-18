
const seatContainer = document.getElementById("seatContainer");
const count = document.getElementById("count");
const total = document.getElementById("total");

const ticketPrice = 250;

for(let i=1;i<=48;i++){

const seat = document.createElement("div");
seat.classList.add("seat");

seat.addEventListener("click",()=>{

seat.classList.toggle("selected");
updateTotal();

});

seatContainer.appendChild(seat);
}

function updateTotal(){

const selectedSeats =
document.querySelectorAll(".seat.selected");

count.innerText = selectedSeats.length;

total.innerText =
selectedSeats.length * ticketPrice;
}

function bookTicket(){

const selectedSeats =
document.querySelectorAll(".seat.selected").length;

if(selectedSeats===0){

alert("Please Select At Least One Seat");
return;
}

alert(
`🎟 Booking Successful!

Seats Booked : ${selectedSeats}
Total Amount : ₹${selectedSeats*ticketPrice}

Enjoy Your Movie 🍿`
);
}

