const button = document.querySelector("#contact button");
const email = document.querySelector("#contact a");
const statusText = document.querySelector('[role="status"]');
if (navigator.clipboard) {
  button.hidden = false;
  button.addEventListener("click", async function () {
    try {
      await navigator.clipboard.writeText(email.href.slice(7));
      statusText.textContent = "Copied!";
    } catch {
      statusText.textContent = "Select the address to copy it manually.";
    }
  });
}
