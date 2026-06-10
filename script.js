const entregas = [

    {
        id: 301,
        transportadora: "RotaMax",
        regiao: "Sudeste",
        prazo: 3,
        real: 7
    },

    {
        id: 302,
        transportadora: "ViaCargo",
        regiao: "Sul",
        prazo: 5,
        real: 5
    },

    {
        id: 303,
        transportadora: "FlashLog",
        regiao: "Nordeste",
        prazo: 4,
        real: 9
    },

    {
        id: 304,
        transportadora: "RotaMax",
        regiao: "Norte",
        prazo: 6,
        real: 4
    },

    {
        id: 305,
        transportadora: "ViaCargo",
        regiao: "Centro-Oeste",
        prazo: 2,
        real: 6
    },

    {
        id: 306,
        transportadora: "FlashLog",
        regiao: "Sul",
        prazo: 5,
        real: 12
    },

    {
        id: 307,
        transportadora: "RotaMax",
        regiao: "Sul",
        prazo: 6,
        real: 9
    },

    {
        id: 308,
        transportadora: "ViaCargo",
        regiao: "Sudeste",
        prazo: 3,
        real: 4
    },

    {
        id: 309,
        transportadora: "FlashLog",
        regiao: "Norte",
        prazo: 5,
        real: 5
    },

    {
        id: 310,
        transportadora: "ViaCargo",
        regiao: "Nordeste",
        prazo: 4,
        real: 8
    }

];

entregas.forEach(entrega => {
    entrega.atraso = Math.max(0, entrega.real - entrega.prazo);
});

const atrasadas = entregas.filter(e => e.atraso > 0);

document.getElementById("total").textContent =
    entregas.length;

document.getElementById("atrasadas").textContent =
    atrasadas.length;

document.getElementById("percentual").textContent =
    Math.round((atrasadas.length / entregas.length) * 100) + "%";

document.getElementById("maior").textContent =
    Math.max(...entregas.map(e => e.atraso)) + " dias";

const tabela =
    document.getElementById("tabelaEntregas");

[...entregas]
    .sort((a, b) => b.atraso - a.atraso)
    .forEach(e => {

        let classe = "verde";

        if (e.atraso >= 4) {
            classe = "vermelho";
        }
        else if (e.atraso >= 1) {
            classe = "amarelo";
        }

        tabela.innerHTML += `
<tr>
<td>${e.id}</td>
<td>${e.transportadora}</td>
<td>${e.regiao}</td>
<td class="${classe}">
${e.atraso} dias
</td>
</tr>
`;

    });

new Chart(
    document.getElementById("transportadoraChart"),
    {
        type: "bar",
        data: {
            labels: [
                "RotaMax",
                "ViaCargo",
                "FlashLog"
            ],
            datasets: [{
                label: "Entregas atrasadas",
                data: [2, 3, 2]
            }]
        }
    });

new Chart(
    document.getElementById("regiaoChart"),
    {
        type: "pie",
        data: {
            labels: [
                "Sul",
                "Sudeste",
                "Nordeste",
                "Centro-Oeste"
            ],
            datasets: [{
                data: [2, 2, 2, 1]
            }]
        }
    });

const ranking =
    [...atrasadas]
        .sort((a, b) => b.atraso - a.atraso);

new Chart(
    document.getElementById("rankingChart"),
    {
        type: "bar",
        data: {
            labels: ranking.map(
                e => "Entrega " + e.id
            ),
            datasets: [{
                label: "Dias de atraso",
                data: ranking.map(
                    e => e.atraso
                )
            }]
        },
        options: {
            indexAxis: 'y'
        }
    });