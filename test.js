const data = {
  name: "teste",
  description: "eteste.ec",
};

const columnMap = ["name", "description" ];

const columns = Object.keys(data).map((key) => columnMap[0]);


console.log(columns);
