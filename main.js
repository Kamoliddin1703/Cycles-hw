const users = {};

for (let i = 1; i <= 10; i++) {
  const name = prompt(`Введите имя пользователя №${i}:`);
  let age = prompt(`Введите возраст пользователя №${i}:`);
  
  age = Number(age);

  users[i] = {
    name: name,
    age: age
  };
}

for (let i = 1; i <= 10; i++) {
  console.log(`Пользователь - ${i}`);
  console.log(`Имя - ${users[i].name}`);
  console.log(`Возраст - ${users[i].age}`);
}

console.log("Весь объект users:", users);