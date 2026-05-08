const registerBtn = document.getElementById("registerBtn");

const modal = document.getElementById("modal");

const submitRegister =
document.getElementById("submitRegister");

const username =
document.getElementById("username");

const secretFiles =
document.querySelectorAll(".secret-file");

// ABRIR MODAL

registerBtn.addEventListener("click", () => {

  modal.style.display = "flex";

});

// CADASTRO

submitRegister.addEventListener("click", () => {

  if(username.value.trim() === ""){

    alert("Digite um nome.");
    return;

  }

  // LIBERAR ARQUIVOS

  secretFiles.forEach(file => {

    file.classList.remove("locked");

    file.innerHTML += `
      <p style="margin-top:10px;color:#005eff;">
        ACESSO LIBERADO
      </p>
    `;

  });

  alert(`
    Bem-vindo(a) agente ${username.value}.
    Acesso autorizado.
  `);

  modal.style.display = "none";

});

// FECHAR MODAL AO CLICAR FORA

window.addEventListener("click", (e) => {

  if(e.target === modal){

    modal.style.display = "none";

  }

});