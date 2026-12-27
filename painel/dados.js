const POSICAO = "2026-12-27";
const PEDIDOS = [
 {
  "pedido": "PED-0001",
  "cliente": "Ateliê Girassol",
  "descricao": "Troféu",
  "valor": 375.0,
  "entrega": "2026-08-11",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0002",
  "cliente": "Maquetes Horizonte",
  "descricao": "Topo de bolo",
  "valor": 140.0,
  "entrega": "2026-08-22",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0003",
  "cliente": "Maquetes Horizonte",
  "descricao": "Kit de lembrancinhas",
  "valor": 670.0,
  "entrega": "2026-08-24",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0004",
  "cliente": "Maquetes Horizonte",
  "descricao": "Peça de reposição",
  "valor": 70.0,
  "entrega": "2026-08-15",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0005",
  "cliente": "Ateliê Girassol",
  "descricao": "Troféu",
  "valor": 90.0,
  "entrega": "2026-08-24",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0006",
  "cliente": "Bike Center Trilha",
  "descricao": "Kit de lembrancinhas",
  "valor": 380.0,
  "entrega": "2026-08-30",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0007",
  "cliente": "Ateliê Girassol",
  "descricao": "Maquete",
  "valor": 805.0,
  "entrega": "2026-08-27",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0008",
  "cliente": "Bike Center Trilha",
  "descricao": "Troféu",
  "valor": 195.0,
  "entrega": "2026-09-04",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0009",
  "cliente": "Ateliê Girassol",
  "descricao": "Maquete",
  "valor": 935.0,
  "entrega": "2026-08-31",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0010",
  "cliente": "Ateliê Girassol",
  "descricao": "Maquete",
  "valor": 1255.0,
  "entrega": "2026-08-29",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0011",
  "cliente": "Escola Pequeno Passo",
  "descricao": "Kit de lembrancinhas",
  "valor": 235.0,
  "entrega": "2026-09-07",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0012",
  "cliente": "Escola Pequeno Passo",
  "descricao": "Kit de lembrancinhas",
  "valor": 250.0,
  "entrega": "2026-09-16",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0013",
  "cliente": "Escola Pequeno Passo",
  "descricao": "Kit de lembrancinhas",
  "valor": 515.0,
  "entrega": "2026-09-12",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0014",
  "cliente": "Pet Shop Focinho",
  "descricao": "Topo de bolo",
  "valor": 125.0,
  "entrega": "2026-09-17",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0015",
  "cliente": "Maquetes Horizonte",
  "descricao": "Chaveiro personalizado",
  "valor": 190.0,
  "entrega": "2026-09-19",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0016",
  "cliente": "Bike Center Trilha",
  "descricao": "Chaveiro personalizado",
  "valor": 285.0,
  "entrega": "2026-09-24",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0017",
  "cliente": "Papelaria Ponto Final",
  "descricao": "Troféu",
  "valor": 285.0,
  "entrega": "2026-09-26",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0018",
  "cliente": "Escola Pequeno Passo",
  "descricao": "Suporte de parede",
  "valor": 130.0,
  "entrega": "2026-09-25",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0019",
  "cliente": "Papelaria Ponto Final",
  "descricao": "Troféu",
  "valor": 310.0,
  "entrega": "2026-09-30",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0020",
  "cliente": "Maquetes Horizonte",
  "descricao": "Kit de lembrancinhas",
  "valor": 525.0,
  "entrega": "2026-10-04",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0021",
  "cliente": "Pet Shop Focinho",
  "descricao": "Topo de bolo",
  "valor": 95.0,
  "entrega": "2026-10-05",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0022",
  "cliente": "Maquetes Horizonte",
  "descricao": "Kit de lembrancinhas",
  "valor": 435.0,
  "entrega": "2026-10-09",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0023",
  "cliente": "Escola Pequeno Passo",
  "descricao": "Maquete",
  "valor": 690.0,
  "entrega": "2026-10-13",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0024",
  "cliente": "Ateliê Girassol",
  "descricao": "Suporte de parede",
  "valor": 250.0,
  "entrega": "2026-10-12",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0025",
  "cliente": "Estúdio Nuvem",
  "descricao": "Kit de lembrancinhas",
  "valor": 305.0,
  "entrega": "2026-10-10",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0026",
  "cliente": "Pet Shop Focinho",
  "descricao": "Kit de lembrancinhas",
  "valor": 505.0,
  "entrega": "2026-10-14",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0027",
  "cliente": "Bike Center Trilha",
  "descricao": "Kit de lembrancinhas",
  "valor": 455.0,
  "entrega": "2026-10-22",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0028",
  "cliente": "Maquetes Horizonte",
  "descricao": "Chaveiro personalizado",
  "valor": 210.0,
  "entrega": "2026-10-25",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0029",
  "cliente": "Pet Shop Focinho",
  "descricao": "Troféu",
  "valor": 310.0,
  "entrega": "2026-10-21",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0030",
  "cliente": "Doceria Canela",
  "descricao": "Maquete",
  "valor": 580.0,
  "entrega": "2026-10-24",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0031",
  "cliente": "Estúdio Nuvem",
  "descricao": "Kit de lembrancinhas",
  "valor": 595.0,
  "entrega": "2026-10-20",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0032",
  "cliente": "Pet Shop Focinho",
  "descricao": "Kit de lembrancinhas",
  "valor": 240.0,
  "entrega": "2026-10-27",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0033",
  "cliente": "Ateliê Girassol",
  "descricao": "Topo de bolo",
  "valor": 120.0,
  "entrega": "2026-10-26",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0034",
  "cliente": "Estúdio Nuvem",
  "descricao": "Troféu",
  "valor": 230.0,
  "entrega": "2026-10-26",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0035",
  "cliente": "Maquetes Horizonte",
  "descricao": "Troféu",
  "valor": 340.0,
  "entrega": "2026-11-07",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0036",
  "cliente": "Ateliê Girassol",
  "descricao": "Troféu",
  "valor": 100.0,
  "entrega": "2026-11-09",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0037",
  "cliente": "Doceria Canela",
  "descricao": "Maquete",
  "valor": 1315.0,
  "entrega": "2026-11-13",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0038",
  "cliente": "Doceria Canela",
  "descricao": "Suporte de parede",
  "valor": 160.0,
  "entrega": "2026-11-05",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0039",
  "cliente": "Doceria Canela",
  "descricao": "Kit de lembrancinhas",
  "valor": 640.0,
  "entrega": "2026-11-19",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0040",
  "cliente": "Estúdio Nuvem",
  "descricao": "Peça de reposição",
  "valor": 85.0,
  "entrega": "2026-11-17",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0041",
  "cliente": "Estúdio Nuvem",
  "descricao": "Maquete",
  "valor": 880.0,
  "entrega": "2026-11-13",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0042",
  "cliente": "Doceria Canela",
  "descricao": "Suporte de parede",
  "valor": 245.0,
  "entrega": "2026-11-27",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0043",
  "cliente": "Pet Shop Focinho",
  "descricao": "Topo de bolo",
  "valor": 70.0,
  "entrega": "2026-11-23",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0044",
  "cliente": "Maquetes Horizonte",
  "descricao": "Peça de reposição",
  "valor": 45.0,
  "entrega": "2026-11-26",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0045",
  "cliente": "Estúdio Nuvem",
  "descricao": "Topo de bolo",
  "valor": 55.0,
  "entrega": "2026-11-23",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0046",
  "cliente": "Papelaria Ponto Final",
  "descricao": "Miniatura",
  "valor": 95.0,
  "entrega": "2026-12-07",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0047",
  "cliente": "Ateliê Girassol",
  "descricao": "Kit de lembrancinhas",
  "valor": 615.0,
  "entrega": "2026-12-02",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0048",
  "cliente": "Pet Shop Focinho",
  "descricao": "Miniatura",
  "valor": 395.0,
  "entrega": "2026-11-30",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0049",
  "cliente": "Estúdio Nuvem",
  "descricao": "Suporte de parede",
  "valor": 245.0,
  "entrega": "2026-12-04",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0050",
  "cliente": "Maquetes Horizonte",
  "descricao": "Topo de bolo",
  "valor": 100.0,
  "entrega": "2026-12-13",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0051",
  "cliente": "Maquetes Horizonte",
  "descricao": "Peça de reposição",
  "valor": 65.0,
  "entrega": "2026-12-17",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0052",
  "cliente": "Ateliê Girassol",
  "descricao": "Suporte de parede",
  "valor": 230.0,
  "entrega": "2026-12-09",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0053",
  "cliente": "Estúdio Nuvem",
  "descricao": "Chaveiro personalizado",
  "valor": 395.0,
  "entrega": "2026-12-19",
  "status": "Em produção"
 },
 {
  "pedido": "PED-0054",
  "cliente": "Maquetes Horizonte",
  "descricao": "Chaveiro personalizado",
  "valor": 325.0,
  "entrega": "2026-12-16",
  "status": "Em produção"
 },
 {
  "pedido": "PED-0055",
  "cliente": "Bike Center Trilha",
  "descricao": "Suporte de parede",
  "valor": 115.0,
  "entrega": "2026-12-18",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0056",
  "cliente": "Pet Shop Focinho",
  "descricao": "Topo de bolo",
  "valor": 60.0,
  "entrega": "2027-01-01",
  "status": "Em produção"
 },
 {
  "pedido": "PED-0057",
  "cliente": "Pet Shop Focinho",
  "descricao": "Miniatura",
  "valor": 245.0,
  "entrega": "2026-12-23",
  "status": "Entregue"
 },
 {
  "pedido": "PED-0058",
  "cliente": "Maquetes Horizonte",
  "descricao": "Topo de bolo",
  "valor": 120.0,
  "entrega": "2026-12-28",
  "status": "Em produção"
 },
 {
  "pedido": "PED-0059",
  "cliente": "Pet Shop Focinho",
  "descricao": "Kit de lembrancinhas",
  "valor": 255.0,
  "entrega": "2027-01-02",
  "status": "Pronto"
 },
 {
  "pedido": "PED-0060",
  "cliente": "Bike Center Trilha",
  "descricao": "Peça de reposição",
  "valor": 45.0,
  "entrega": "2027-01-01",
  "status": "Orçamento"
 }
];
