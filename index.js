// Завдання 1. Управління списком товарів
const products = [
  'Laptop',
  'Phone',
  'Tablet',
  'Headphones',
  'Monitor',
  'Keyboard',
];

function addProduct(array, product) {
  const newProduct = array.push(product);
  return newProduct;
}

addProduct(products, 'Mouse');
addProduct(products, 'Phone charger');

function removeProduct(array, product) {
  const index = array.indexOf(product);

  if (index !== -1) {
    array.splice(index, 1);
  } else {
    alert('Product unavailable');
  }
  return array;
}

removeProduct(products, 'Monitor');

function replaceProduct(array, oldProduct, newProduct) {
  const i = array.indexOf(oldProduct);

  if (i !== -1) {
    array.splice(i, 1, newProduct);
    console.log(array);
  } else {
    alert('Product unavailable');
  }
  return array;
}

replaceProduct(products, 'Tablet', 'E-book');

function checkProduct(array, product) {
  const check = array.includes(product);
  return check;
}

console.log(checkProduct(products, 'Mouse'));
console.log(checkProduct(products, 'E-book'));
console.log(checkProduct(products, 'Stylus'));

function getProducts(array) {
  const getting = array.join(', ');
  console.log(getting);
  return getting;
}

getProducts(products);

// Завдання 2. Аналіз списку оцінок
const scores = [85, 92, 67, 100, 74, 58, 91, 76, 88];

function getScores(array) {
  for (const score of array) {
    console.log(score);
  }
}

getScores(scores);

function getPassedScores(array) {
  let newScores = [];
  for (const score of array) {
    if (score >= 70) {
      newScores.push(score);
    }
  }
  console.log(newScores);
  return newScores;
}

getPassedScores(scores);

function getTopScores(array, count) {
  if (count <= 0) {
    const emptyArray = [];
    console.log(emptyArray);
    return emptyArray;
  } else {
    const topScores = array.slice(-count);
    console.log(topScores);
    return topScores;
  }
}
getTopScores(scores, 4);

function removeLowestScore(array) {
  let min = array[0];
  let index = 0;
  for (let i = 0; i < array.length; i += 1) {
    if (array[i] < min) {
      min = array[i];
      index = i;
    }
  }
  array.splice(index, 1);
  return min;
}

removeLowestScore(scores);
console.log(scores);

// Завдання 3. Обробка повідомлень
const messages = 'Hello|How are you?|See you tomorrow|Good morning|Thank you';

function getMessages(string) {
  const messagesArray = string.split('|');
  console.log(messagesArray);
  return messagesArray;
}

getMessages(messages);

function getMessagesCount(string) {
  const mesArray = string.split('|');
  console.log(mesArray.length);
  return mesArray.length;
}

getMessagesCount(messages);

function findMessage(string, message) {
  const messageArray = string.split('|');
  const includes = messageArray.includes(message);
  console.log(includes);
  return includes;
}

findMessage(messages, 'Hello');
findMessage(messages, 'Sometimes');
findMessage(messages, 'Maybe');

function removeMessage(string, message) {
  const array = string.split('|');
  const indexArray = array.indexOf(message);

  if (indexArray !== -1) {
    const del = array.splice(indexArray, 1);
    const line = array.join('|');
    console.log(line);
    return line;
  } else {
    alert('Message unavailable');
    console.log(string);
    return string;
  }
}

removeMessage(messages, 'See you tomorrow');
removeMessage(messages, 'Hi');
removeMessage(messages, 'We can meet');

// Завдання 4. Управління чергою клієнтів
const clients = ['Anna', 'John', 'Kate', 'Michael', 'Sophia'];

function addClient(array, client) {
  const newClients = array.push(client);
}

addClient(clients, 'David');
addClient(clients, 'Stacy');
console.log(clients);

function addVIPClient(array, client) {
  const newVip = array.unshift(client);
}

addVIPClient(clients, 'Jacob');
console.log(clients);

function serveClient(array) {
  const delFirst = array.shift();
  console.log(delFirst);
}

serveClient(clients);
serveClient(clients);

function cancelLastClient(array) {
  const delLast = array.pop();
  console.log(delLast);
}

cancelLastClient(clients);

function getClients(array) {
  console.log(array.join(' → '));
  return array.join(' → ');
}

getClients(clients);
