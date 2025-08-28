// '순한맛' 레시피를 콘솔에 출력하는 함수입니다.
function showMildRecipe() {
  console.log("순한맛 주문이 들어왔어요.");
  console.log("고추장 10g, 고춧가루 15g이 필요합니다.");
}

// '매운맛' 레시피를 콘솔에 출력하는 함수입니다.
function showHotRecipe() {
  console.log("매운맛 주문이 들어왔어요.");
  console.log("고추장 20g, 고춧가루 20g이 필요합니다.");
}

// '엄청 매운맛' 레시피를 콘솔에 출력하는 함수입니다.
function showVeryHotRecipe() {
  console.log("엄청 매운맛 주문이 들어왔어요.");
  console.log("고추장 30g, 고춧가루 25g이 필요합니다.");
}

// 주문할 맛을 'taste'라는 상수에 저장합니다. 이 값을 바꾸면 다른 레시피가 출력됩니다.
const taste = "엄청 매운맛";

// 'taste' 상수의 값에 따라 다른 함수를 호출하는 조건문입니다.
if (taste === "순한맛") {
  // taste가 "순한맛"과 일치하면 showMildRecipe 함수를 호출합니다.
  showMildRecipe();
} else if (taste === "매운맛") {
  // taste가 "매운맛"과 일치하면 showHotRecipe 함수를 호출합니다.
  showHotRecipe();
} else {
  // 위의 두 조건에 모두 해당하지 않으면 (여기서는 "엄청 매운맛"일 경우) showVeryHotRecipe 함수를 호출합니다.
  showVeryHotRecipe();
}
