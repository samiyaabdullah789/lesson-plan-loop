// 1. Creating a Lesson Plan(Using for loop )
// method1 without ternary operator
let myWork = [];

for (let i = 1; i <= 10; i++) {
    let statusValue;
    if (i % 2 === 1) {
        statusValue = true;   // odd lessons: true
    } else {
        statusValue = false;  // even lessons: false
    }

    const lesson = {
        name: "Lesson " + i,
        status: statusValue
    };

    myWork.push(lesson);
}

console.log(myWork);

// method 2 use ternary operator
const work = [];

for (let i = 1; i <= 10; i++) {
  const lesson = {
    name: "Lesson " + i,
    status: (i % 2 === 1) ? true : false
  };
  myWork.push(lesson);
}

console.log(work);
