const users = [
  {
    fullname: "Rahul Sharma",
    image: "https://randomuser.me/api/portraits/men/21.jpg",
    profession: "Frontend Developer",
    description: "Creates modern and responsive web interfaces.",
    tag: "frontend"
  },
  {
    fullname: "Priya Verma",
    image: "https://randomuser.me/api/portraits/women/22.jpg",
    profession: "UI/UX Designer",
    description: "Designs user-centered and visually appealing products.",
    tag: "design"
  },
  {
    fullname: "Aman Gupta",
    image: "https://randomuser.me/api/portraits/men/23.jpg",
    profession: "Full Stack Developer",
    description: "Builds scalable web applications using MERN stack.",
    tag: "fullstack"
  },
  {
    fullname: "Neha Singh",
    image: "https://randomuser.me/api/portraits/women/24.jpg",
    profession: "Content Writer",
    description: "Writes blogs, articles, and technical documentation.",
    tag: "content"
  },
  {
    fullname: "Vikram Iyer",
    image: "https://randomuser.me/api/portraits/men/25.jpg",
    profession: "Data Analyst",
    description: "Turns raw data into meaningful insights.",
    tag: "data"
  },
  {
    fullname: "Kavita Nair",
    image: "https://randomuser.me/api/portraits/women/26.jpg",
    profession: "Digital Marketer",
    description: "Drives growth through SEO and social media campaigns.",
    tag: "marketing"
  },
  {
    fullname: "Rohit Malhotra",
    image: "https://randomuser.me/api/portraits/men/27.jpg",
    profession: "Mobile App Developer",
    description: "Develops high-performance Android and iOS apps.",
    tag: "mobile"
  },
  
 
  {
    fullname: "Pooja Chawla",
    image: "https://randomuser.me/api/portraits/women/30.jpg",
    profession: "QA Engineer",
    description: "Ensures software quality through testing.",
    tag: "qa"
  }
];



//For free APIs we can use lorem picsum and Json placeholder javascript object notation

//hire@sheryains.com
//sarthaksharma@sheryains.com
var sum ="";
users.forEach(function(elem){
   sum += ` <div class="cards">
            <img src="${elem.image}" alt="">
            <h3>${elem.fullname}</h3>
            <h4>${elem.profession}</h4>
            <p>${elem.description}</p>
        </div>`
 
})

 let main = document.querySelector('main')
 main.innerHTML = sum;

