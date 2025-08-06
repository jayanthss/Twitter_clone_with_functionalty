let underline = document.querySelector(".underline");
let forYou = document.querySelector(".for_you");
let following = document.querySelector(".Following");

forYou.addEventListener("click", () => {
  if (underline.style.left !== "108px") {
    underline.style.left = "108px";
    forYou.classList.add('text-white');
    forYou.classList.remove('text-gray-500');
    following.classList.add('text-gray-500');
    following.classList.remove('text-white');
  }
});

following.addEventListener("click", () => {
  if (underline.style.left !== "411px") {
    underline.style.left = "411px";
    following.classList.add('text-white');
    following.classList.remove('text-gray-500');
    forYou.classList.add('text-gray-500');
    forYou.classList.remove('text-white');
  }
});
