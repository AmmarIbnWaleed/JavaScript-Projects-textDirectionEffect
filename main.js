const ele = document.getElementById("ele");

ele.addEventListener("mouseenter", () => {
  ele.setAttribute("dir", "ltr");
});

ele.addEventListener("mouseleave", () => {
  ele.setAttribute("dir", "rtl");
});
