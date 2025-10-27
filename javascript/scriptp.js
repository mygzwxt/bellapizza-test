document.getElementById("orderForm").addEventListener("submit", function (event) {
    event.preventDefault();
  
    const cep = document.getElementById("cep").value;
    const endereco = document.getElementById("endereco").value;
    const numero = document.getElementById("numero").value;
    const complemento = document.getElementById("complemento").value;
    const time = parseInt(document.getElementById("time").value);
  
    // Obtém os tipos de pizza selecionados
    const pizzaCheckboxes = document.querySelectorAll('input[type="checkbox"]:checked');
    const pizzaTypes = Array.from(pizzaCheckboxes).map(pizza => pizza.nextElementSibling.textContent).join(", ");
  
    // Mostra o tempo estimado de preparo
    startCountdown(time);
  
    // Salva o pedido no histórico
    saveOrder(cep, endereco, numero, complemento, pizzaTypes, time);
  
    // Limpa o formulário
    document.getElementById("orderForm").reset();
  });
  
  function startCountdown(minutes) {
    let seconds = minutes * 60;
    const timeDisplay = document.getElementById("timeDisplay");
  
    const interval = setInterval(() => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        timeDisplay.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  
        if (seconds > 0) {
            seconds--;
        } else {
            clearInterval(interval);
            alert("Seu pedido está pronto para saída!");
        }
    }, 1000);
  }
  
  function saveOrder(cep, endereco, numero, complemento, pizzaTypes, time) {
    const orderHistory = document.getElementById("orderHistory");
    const orderItem = document.createElement("li");
    orderItem.classList.add("list-group-item");
    orderItem.textContent = `Pedido: ${pizzaTypes} | CEP: ${cep} | Endereço: ${endereco} | Número: ${numero} | Complemento: ${complemento} | Tempo: ${time} min`;
    orderHistory.appendChild(orderItem);
  }
  
  function verificarAniversariante() {
      const isBirthday = document.getElementById("aniversariante").checked;
      if (isBirthday) {
          alert("Parabéns! Você ganhou um desconto especial de aniversário!");
      }
  }
  //Função para atualizar o total do pedido
  function atualizarPedido() {
    let total = 0;
    const pizzas =
  document.querySelectorAll('.pizza-item input[type="checkbox"]');
  
   pizzas.forEach(pizza => { if (pizza.checked) { total += parseFloat(pizza.value); }                                          
                           });
  
  document.getElementById('valorTotal').textContent = `R$${total.toFixed(2)}`;
     }
  
  //Função para mostra ou esconder campos de endereço
  function toggleEndereco(show) { 
      const enderecoFields = document.getElementById("enderecoFields");
      enderecoFields.style.display = show ?"block" : "none";
      
  }
  
  
  