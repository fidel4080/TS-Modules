// import { getProductName as pName, Course } from "./TS-module";

// console.log(pName({ productName: "TS course" }));
// console.log(Course);

//==================================================================
// EXPORTING AND IMPORTING CODE FROM BARREL FILES

// import { Product, productList } from "./utils";
// // import answer from "./TS-module";

// // console.log(answer);

// console.log(Product);
// console.log(productList);

// import { released, courseName } from "./TS-module";

// if (released) {
//   import("./TS-module").then(() => {
//     console.log(`Course Name is ${courseName}`);
//   });
// }

//=======================================================
// import * as config from "./config.json";
//=======================================================

// ambient declaration

import { addition } from "ambient";
addition(20, 23);

addition(); // returns string

//=======================================================
