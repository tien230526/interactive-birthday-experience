window.addEventListener("load", () => {
  window.setTimeout(() => {
    document.body.classList.remove("not-loaded");

    const titleElement = document.getElementById("title");
    if (!titleElement) return;

    const title = "Chúc bạn luôn vui!!!";
    let index = 0;

    function appendNextCharacter() {
      if (index >= title.length) return;
      titleElement.textContent += title[index];
      index += 1;
      window.setTimeout(appendNextCharacter, 180);
    }

    appendNextCharacter();
  }, 1000);
});
