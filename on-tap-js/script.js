//default parameter

// const sum = (a, b) => {
//   return a + b;
// };
// console.log(sum(10, 20));

// const sum= (a, b) => {
//     a= a || 0;
//     b=b || 0;
//     return a + b;
// }// check xem  co truyen vao a khong neu khong thi gan gia tri mac dinh la 0 con neu co thi gan a cho no  tuong tu voi b
// console.log(sum(10));

//spread syntax
// const array1= [1, 2, 3];
// const array2= [4, 5, 6];
//const array3= [ id:1
// Name: "Nguyen Van A"
//];
//const array3= [ id:1
Name: "Nguyen Van A";
//];
// console.log( ...array1);
// khi ta dùng 3 dấu chấm  array1 thì nó sẽ lấy ra các giá trị trong mảng đó và nó trải ra thành 1  2 3  (các số lấy ra từ mảng này)
// tiếp đó ta có mảng array3 là mảng nối giữa mảng 1 và mảng 2
// const array3=[1,2,3,4,5,6];
// const array34= [...array1, ...array2];
// console.log( ...array1);
// console.log( ...array2);
// console.log( ...array3);
let infoUser = {
  fullName: "Nguyen Van A",
  email: "namtest@gmail.com",
};
let infoUpdate = {
  Phone: "0123456789",
  age: 20,
};
let infoFinal = {
  ...infoUser,
  ...infoUpdate,
};

console.log(infoUser.fullName);
console.log(infoUpdate);
console.log(infoFinal);
