document.addEventListener("DOMContentLoaded", function(){

  /* =========================
     FORMULÁRIO
  ========================= */

  const form = document.getElementById("formulario");

  if(form){

    form.addEventListener("submit", function(event){

      event.preventDefault();

      const nome = document.getElementById("nome").value;
      const email = document.getElementById("email").value;

      const mensagem = document.getElementById("mensagem");

      if(nome === "" || email === ""){

        mensagem.innerHTML = "Preencha os campos corretamente.";
        mensagem.style.color = "red";

      }else{

        mensagem.innerHTML = "Cadastro enviado com sucesso!";
        mensagem.style.color = "green";

        form.reset();

      }

    });

  }

  /* =========================
     CANVAS
  ========================= */

  const canvas = document.getElementById("meuCanvas");

  if(canvas){

    const ctx = canvas.getContext("2d");

    const seletorCor = document.getElementById("cor");

    let desenhando = false;

    canvas.width = canvas.offsetWidth;
    canvas.height = 400;

    ctx.lineWidth = 4;
    ctx.lineCap = "round";

    canvas.addEventListener("mousedown", function(e){

      desenhando = true;

      ctx.beginPath();

      ctx.moveTo(e.offsetX, e.offsetY);

    });

    canvas.addEventListener("mousemove", function(e){

      if(!desenhando) return;

      ctx.strokeStyle = seletorCor.value;

      ctx.lineTo(e.offsetX, e.offsetY);

      ctx.stroke();

    });

    canvas.addEventListener("mouseup", function(){

      desenhando = false;

      ctx.beginPath();

    });

    canvas.addEventListener("mouseleave", function(){

      desenhando = false;

      ctx.beginPath();

    });

    window.limparCanvas = function(){

      ctx.clearRect(0, 0, canvas.width, canvas.height);

    };

  }

});