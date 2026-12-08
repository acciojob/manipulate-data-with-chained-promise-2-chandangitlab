
function manipulateData() {
  const outputDiv = document.getElementById("output");

  
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([1, 2, 3, 4]);
    }, 3000);
  })
    
    .then((arr) => {
      const evens = arr.filter((num) => num % 2 === 0);
      return new Promise((resolve) => {
        setTimeout(() => {
          outputDiv.textContent = evens.join(",");
          resolve(evens);
        }, 1000);
      });
    })
    
    .then((evens) => {
      const doubled = evens.map((num) => num * 2);
      return new Promise((resolve) => {
        setTimeout(() => {
          outputDiv.textContent = doubled.join(",");
          resolve(doubled);
        }, 2000);
      });
    });
}

manipulateData();