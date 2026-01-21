let plans =
  // JSON.parse(localStorage.getItem("plans"))
  [
    {
      id: 1,
      title: "ertalab 6 da uyg'onish",
      isDone: false,
    },
    {
      id: 2,
      title: "kitob o'qish 10 bet kitob o'qish",
      isDone: true,
    },
  ];

const cards = document.querySelector(".cards");
const forms = document.querySelector(".forms");
const input = document.querySelector(".input");
const madal = document.querySelector(".madal");
const madalbtn = document.querySelector(".madalbtn");
const cancel = document.querySelector(".cancel");
const apply = document.querySelector(".apply");
const inputModal=document.querySelector(".inputModal")





apply.addEventListener('click', () => {

  const malumot = inputModal.value.trim();
  
  if (malumot) {
    const obj = {
    id: Math.floor(Math.random() * 99999),
    title: malumot,
    isDone: false,
  };

  plans.push(obj);
  wreiteData(plans);
  inputModal.value = "";
  } else {
    alert('Iltimos, malumot kiriting!');
  }
});

madalbtn.addEventListener("click", () => {
  madal.classList.add("active");
});
cancel.addEventListener("click", () => {
  madal.classList.remove("active");
});

const wreiteData = (data) => {
  cards.innerHTML = "";
  data.forEach((item) => {
    cards.innerHTML += `
             <div class="row">
                <li>
                  ${item.title}
                </li>
            
              <div>
              
              <button class="btn" onclick="dalete(${item.id})" >
                <img class="trash" src="./imgs/trash.svg" alt="" />
              </button>
              </div>
            `;
  });
};
wreiteData(plans);

forms.addEventListener("submit", (e) => {
  e.preventDefault();

  // const value = input.value.trim();

  // if (value === "") {
  //   return;
  // }

  // const obj = {
  //   id: Math.floor(Math.random() * 99999),
  //   title: value,
  //   isDone: false,
  // };

  // plans.push(obj);
  // wreiteData(plans);
  input.value = "";
});

const dalete = (id) => {
  const filterPlans = plans.filter((item) => {
    return item.id !== id;
  });
  plans = filterPlans;
  wreiteData(plans);
};

// localStorage.setItem("plans", JSON.stringify(plans))
// console.log(JSON.parse(localStorage.getItem("plans")));
