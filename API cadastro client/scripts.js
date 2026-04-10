const API_URL = "https://crudcrud.com/api/e8fe533bc5eb4f5b8437913279ff133a/clientes";
function cadastrarCliente() {
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;

    const cliente = {
        nome: nome,
        email: email
    };
    
    fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(cliente)
    })
            .then(resposta => resposta.json())
            .then(() => {
              listarClientes();
        })
        
            .catch(err => console.log(err));

    }

        function listarClientes() {
            fetch(API_URL)
                .then(resposta => resposta.json())
                .then(clientes => {
                    const lista = document.getElementById("listaClientes");
                    lista.innerHTML = "";

                    clientes.forEach(cliente => {
                        const li = document.createElement("li");

                        li.innerHTML = `
                        ${cliente.nome} - ${cliente.email}
                        <button onclick="excluirCliente('${cliente._id}')">Excluir</button>
                        `;
                    
                        lista.appendChild(li);
                });
                })
                .catch(err => console.log(err));
            }

        function excluirCliente(id) {
            fetch(`${API_URL}/${id}`, {
                method: "DELETE"
            })
            .then(() =>{
                listarClientes();
            })
            .catch(err => console.log(err));
        }
            window.onload = listarClientes;
            
            
            

        

    
