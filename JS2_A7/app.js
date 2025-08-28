// 'calculate'라는 이름의 함수를 선언합니다. 이 함수는 두 개의 숫자(num1, num2)를 매개변수로 받습니다.
function calculate(num1, num2) {
  // 매개변수로 받은 두 숫자의 합을 계산하여 'sum' 상수에 저장합니다.
  const sum = num1 + num2;
  // 매개변수로 받은 두 숫자의 곱을 계산하여 'mult' 상수에 저장합니다.
  const mult = num1 * num2;
  // 위에서 계산한 합(sum)과 곱(mult)을 더하여 최종 결과를 'result' 상수에 저장합니다.
  const result = sum + mult;

  // 템플릿 리터럴을 사용하여 최종 결과를 콘솔에 출력합니다.
  console.log(`결과 : ${result}`);
  // 계산된 최종 결과를 함수 호출 위치에 반환(return)합니다.
  return result;
}

// calculate 함수를 호출합니다. 인자로 10과 34를 전달합니다.
// 함수가 실행되면 콘솔에 "결과 : 384"가 출력됩니다.
calculate(10, 34);
