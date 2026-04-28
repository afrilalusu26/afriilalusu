let userName = "";
const audio = document.getElementById("myAudio");
audio.volume = 0.5;

async function initiateSurprise() {
  audio.load();

  document.getElementById("btn-rahasia").classList.add("hidden");
  const { value: name } = await Swal.fire({
    text: "Isi nama dulu sebelum lanjut!!!",
    input: "text",
    imageUrl: "https://media.tenor.com/zFK_JGH_XhwAAAAm/peachcat-cat.webp",
    imageWidth: 100,
    confirmButtonText: "Lanjut",
    confirmButtonColor: "#38bdf8",
    allowOutsideClick: false,
    inputAttributes: { maxlength: 11 },
    willClose: () => {
      audio.play().catch((e) => console.log("Safari pending..."));
      audio.pause();
    },
    inputValidator: (value) => {
      if (!value) return "Eitsss, tidak bisa kosong";
      if (!/^[a-zA-Z\s]*$/.test(value)) return "Nama cuma bisa huruf!!";
    },
  });

  if (name) {
    userName = name;
    await showSwal(
      `Halo, ${userName}!`,
      "https://media.tenor.com/rQxF8bv3Z8sAAAAm/peach-goma.webp",
    );
    await showSwal(
      `sorry mengganggu waktunya ${userName}...`,
      "https://media.tenor.com/2iYDrHnEo_sAAAAi/cat-question.gif",
    );
    await showSwal(
      "skarang liat ini ee!!",
      "https://media.tenor.com/nSYuBMLsck8AAAAm/cute.webp",
    );
    startProposal();
  } else {
    document.getElementById("btn-rahasia").classList.remove("hidden");
  }
}

async function showSwal(text, img) {
  return Swal.fire({
    text: text,
    imageUrl: img,
    imageWidth: 100,
    timer: 2000,
    timerProgressBar: true,
    showConfirmButton: false,
    allowOutsideClick: false,
  });
}

function startProposal() {
  document.getElementById("start-screen").classList.add("hidden");
  document.body.classList.add("content-active");
  document.getElementById("main-content").classList.remove("hidden");
  const titleText = `Haloooo, ${userName}...`;
  const messageText = `${userName} kalo jadi orang itu harus berbagi jangan egois, masa yang lain jelek ${userName} cantik sandiri.\n\n ${userName} km pake makeup spidol??, soalnya cantiknya permanennn hahaha~ 🙈\n\nsudah tmau basa basi lagi, ${userName} mau tidak den sa? 💙`;
  audio.play().catch((e) => console.log("Play error: ", e));
  setTimeout(() => {
    document.getElementById("icon-box").classList.remove("hidden");
    typeWriter("typing-title", titleText, 90, () => {
      setTimeout(() => {
        typeWriter("typing-text", messageText, 75, () => {
          document.getElementById("choice-buttons").classList.remove("hidden");
        });
      }, 500);
    });
  }, 800);
  setInterval(createHeart, 400);
}

function typeWriter(elementId, text, speed, callback) {
  let i = 0;
  const element = document.getElementById(elementId);
  element.innerHTML = "";
  function typing() {
    if (i < text.length) {
      let char = text.charAt(i);
      if (char === "\n") {
        element.innerHTML += "<br>";
      } else {
        element.innerHTML += char;
      }
      i++;
      setTimeout(typing, speed);
    } else if (callback) callback();
  }
  typing();
}

function handleErrorButton() {
  document.getElementById("no-btn").style.display = "none";
  document.getElementById("error-msg").classList.remove("hidden");
}

function createHeart() {
  const container = document.getElementById("hearts-container");
  const heart = document.createElement("div");
  heart.innerHTML = ["💙", "🩵", "🤍", "✨"][Math.floor(Math.random() * 4)];
  heart.classList.add("floating-heart");
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 15 + 15 + "px";
  heart.style.animationDuration = Math.random() * 2 + 3 + "s";
  container.appendChild(heart);
  setTimeout(() => heart.remove(), 5000);
}

function finalAcceptance() {
  document.getElementById("choice-buttons").style.display = "none";
  document.getElementById("typing-title").style.display = "none";
  document.getElementById("typing-text").style.display = "none";
  document.getElementById("final-message").classList.remove("hidden");
  document.getElementById("wa-link").href =
    `https://wa.me/6285756139487?text=iyaa%20afrii,%20${userName}%20mau`;
  setInterval(createHeart, 100);
}

document.addEventListener("contextmenu", (e) => e.preventDefault());
