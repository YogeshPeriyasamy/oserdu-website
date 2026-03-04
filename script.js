const buttons = document.querySelectorAll(".navItem");
const pages = document.querySelectorAll(".page");

// read the url parameter to activate the correct tab
const urlParams = new URLSearchParams(window.location.search);
const activePage = urlParams.get("page");

if (activePage && document.getElementById(activePage)) {
  pages.forEach((p) => p.classList.remove("active-page"));
  buttons.forEach((b) => b.classList.remove("active"));

  document.getElementById(activePage).classList.add("active-page");
  const activeBtn = document.querySelector(`[data-page="${activePage}"]`);
  console.log("activeBtn", activeBtn);
  if (activeBtn) {
    activeBtn.classList.add("active");
  }

  if (activePage === "content-2") {
    document.body.style.backgroundImage = "url('./assets/bg2.png')";
  } else if (activePage === "content-3") {
    document.body.style.backgroundImage = "url('./assets/bg3.png')";
  } else {
    document.body.style.backgroundImage = "url('./assets/bg1.png')";
  }

  resizeHandler();
  // if(window.innerWidth < 480) {
  //     buttons.forEach((btn) => {
  //         if(!btn.classList.contains("active")){
  //             btn.style.display = "none";
  //         }
  //     });
  // }
}

const tutorials = document.getElementById("tutorials");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    pages.forEach((page) => {
      page.classList.remove("active-page");
    });
    buttons.forEach((btn) => {
      btn.classList.remove("active");
    });
    console.log(pages);
    const target = button.getAttribute("data-page");
    document.getElementById(target).classList.add("active-page");
    button.classList.add("active");
    if (target == "content-2") {
      document.body.style.backgroundImage = "url('./assets/bg2.png')";
      // document.body.style.backgroundSize = "cover";
    } else if (target == "content-3") {
      document.body.style.backgroundImage = "url('./assets/bg3.png')";
    } else {
      document.body.style.backgroundImage = "url('./assets/bg1.png')";
    }

    resizeHandler();
  });
});

const data = [
  {
    img: "url('./assets/tutorial1.png')",
    title: "How do ESR1 Mutations Impact 2L Treatment Decisions?",
    description: "",
    letterspacing: "0%",
    video: "./assets/bloodcancervideo.mp4",
  },
  {
    img: "url('./assets/tutorial2.png')",
    title:
      "Evolving the Breast Cancer Treatment Paradigm: ESR1 Mutations, Liquid Biopsy, and Therapy Sequencing",
    description: "",
    letterspacing: "2%",
    video: "./assets/bloodcancervideo.mp4",
  },
  {
    img: "url('./assets/tutorial3.png')",
    title: "Testing for ESR1 Mutations and Interpreting the Results",
    description: "",
    letterspacing: "0%",
    video: "./assets/bloodcancervideo.mp4",
  },
  {
    img: "url('./assets/tutorial4.png')",
    title: "ESR1m: A Common Driver of Progression Following 1L ET + CDK4/6i",
    description: "",
    letterspacing: "-3%",
    video: "./assets/bloodcancervideo.mp4",
  },
  {
    img: "url('./assets/tutorial4.png')",
    title: "Test for ESR1m with Liquid Biopsy to Address Tumor Heterogeneity",
    description: "",
    letterspacing: "0%",
    video: "./assets/bloodcancervideo.mp4",
  },
  {
    img: "url('./assets/tutorial4.png')",
    title: "How ESR1 Mutations Change the Tumor Biology",
    description: "",
    letterspacing: "0%",
    video: "./assets/bloodcancervideo.mp4",
  },
  {
    img: "url('./assets/tutorial4.png')",
    title: "ESR1 Mutations: Subclonal Nature and Variant Allele Frequency",
    description: "",
  },
];

data.forEach((item) => {
  const card = document.createElement("div");
  card.classList.add("card");
  card.innerHTML = `
    <div class="card-img" style="background-image: ${item.img};"></div>
    <div class="card-content">
        <p class="card-title" style="letter-spacing: ${item.letterspacing};">${item.title}</p>
    </div>`;

  card.addEventListener("click", () => {
    displayVideo(item);
  });
  tutorials.appendChild(card);
});

function displayVideo(card) {
  // console.log("card",card);
  pages.forEach((page) => {
    page.classList.remove("active-page");
  });
  // document.body.style.backgroundSize = "cover";
  document.getElementById("content-4").classList.add("active-page");
  document.getElementById("videoTitle").innerText = card.title;
  document.getElementById("video").src = card.video;
  // document.getElementById("video").play();
  document.getElementById("backBtn").addEventListener("click", () => {
    document.getElementById("content-4").classList.remove("active-page");
    document.getElementById("content-3").classList.add("active-page");
  });
}

function resizeHandler() {
    console.log(window.innerWidth);
  buttons.forEach((btn) => btn.classList.remove("hide-mobile"));

  if (window.innerWidth < 480) {
    const activeBtn = document.querySelector(".navItem.active");

    buttons.forEach((btn) => {
      if (btn !== activeBtn) {
        btn.classList.add("hide-mobile");
      }
    });

    document.querySelector(".head").innerHTML= `<img style="width: 23px; height: 20px;" src="./assets/mobileHomeIcon.svg" alt="">`;
  }
}

resizeHandler();
window.addEventListener("resize", resizeHandler);
