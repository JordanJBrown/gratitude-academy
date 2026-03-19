//Order Arrow
const orderArrow = document.querySelector("#orderArrow");

orderArrow.addEventListener("mouseover", function () {
  this.src = "images/GuideArrowLight.png";
});

orderArrow.addEventListener("mouseout", function () {
  this.src = "images/GuideArrowBlue.png";
});

//"Click Here to Start" Section
const toggleButton1 = document.querySelector("#toggleButton1");
const toggledText1 = document.querySelector("#toggledText1");
const arrow1 = document.querySelector("#arrow1");

toggleButton1.addEventListener("click", function () {
  toggledText1.classList.toggle("hidden");
  arrow1.classList.toggle("rotate-90");
});

const toggleComplete1 = document.querySelector("#toggleComplete1");
const toggledCompleteText1 = document.querySelector("#toggledCompleteText1");
const checkMark1 = document.querySelector("#checkMark1");

toggleComplete1.addEventListener("click", function () {
  if (toggledCompleteText1.innerHTML !== "COMPLETE!") {
    toggledCompleteText1.innerHTML = "COMPLETE!";
    checkMark1.src = "images/Green-Circle.png";
  } else {
    toggledCompleteText1.innerHTML = "Mark Complete";
    checkMark1.src = "images/Blank-Circle.png";
  }
});

//"Download" Section
const toggleButton2 = document.querySelector("#toggleButton2");
const toggledText2 = document.querySelector("#toggledText2");
const arrow2 = document.querySelector("#arrow2");

toggleButton2.addEventListener("click", function () {
  toggledText2.classList.toggle("hidden");
  arrow2.classList.toggle("rotate-90");
});

const toggleComplete2 = document.querySelector("#toggleComplete2");
const toggledCompleteText2 = document.querySelector("#toggledCompleteText2");
const checkMark2 = document.querySelector("#checkMark2");

toggleComplete2.addEventListener("click", function () {
  if (toggledCompleteText2.innerHTML !== "COMPLETE!") {
    toggledCompleteText2.innerHTML = "COMPLETE!";
    checkMark2.src = "images/Green-Circle.png";
  } else {
    toggledCompleteText2.innerHTML = "Mark Complete";
    checkMark2.src = "images/Blank-Circle.png";
  }
});

//"Reflect" Section
const toggleButton3 = document.querySelector("#toggleButton3");
const toggledText3 = document.querySelector("#toggledText3");
const arrow3 = document.querySelector("#arrow3");

toggleButton3.addEventListener("click", function () {
  toggledText3.classList.toggle("hidden");
  arrow3.classList.toggle("rotate-90");
});

const toggleComplete3 = document.querySelector("#toggleComplete3");
const toggledCompleteText3 = document.querySelector("#toggledCompleteText3");
const checkMark3 = document.querySelector("#checkMark3");

toggleComplete3.addEventListener("click", function () {
  if (toggledCompleteText3.innerHTML !== "COMPLETE!") {
    toggledCompleteText3.innerHTML = "COMPLETE!";
    checkMark3.src = "images/Green-Circle.png";
  } else {
    toggledCompleteText3.innerHTML = "Mark Complete";
    checkMark3.src = "images/Blank-Circle.png";
  }
});

//"Next Steps" Section
const toggleButton4 = document.querySelector("#toggleButton4");
const toggledText4 = document.querySelector("#toggledText4");
const arrow4 = document.querySelector("#arrow4");

toggleButton4.addEventListener("click", function () {
  toggledText4.classList.toggle("hidden");
  arrow4.classList.toggle("rotate-90");
});

const toggleComplete4 = document.querySelector("#toggleComplete4");
const toggledCompleteText4 = document.querySelector("#toggledCompleteText4");
const checkMark4 = document.querySelector("#checkMark4");

toggleComplete4.addEventListener("click", function () {
  if (toggledCompleteText4.innerHTML !== "COMPLETE!") {
    toggledCompleteText4.innerHTML = "COMPLETE!";
    checkMark4.src = "images/Green-Circle.png";
  } else {
    toggledCompleteText4.innerHTML = "Mark Complete";
    checkMark4.src = "images/Blank-Circle.png";
  }
});
