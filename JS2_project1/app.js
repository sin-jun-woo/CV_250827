// 이메일과 비밀번호의 유효성을 검사하는 'validate' 함수를 선언합니다.
function validate(email, password) {
  // 유효성 검사 결과를 저장할 'message'라는 빈 배열을 선언합니다.
  const message = [];

  // 1. 이메일 유효성 검사
  // email 문자열에 '@' 문자가 포함되어 있는지 확인합니다. indexOf()는 문자를 찾지 못하면 -1을 반환합니다.
  if (email.indexOf("@") === -1) {
    // '@'가 없으면, 오류 메시지를 message 배열에 추가(push)합니다.
    message.push("이메일 주소를 다시 확인해주세요.");
  } else {
    // '@'가 있으면, 성공 메시지를 message 배열에 추가합니다.
    message.push("이메일 주소를 올바르게 입력했습니다.");
  }

  // 2. 비밀번호 유효성 검사
  // 비밀번호의 길이가 8자 미만이거나 12자를 초과하는지 확인합니다.
  if (password.length < 8 || password.length > 12) {
    // 비밀번호 길이가 조건에 맞지 않으면, 오류 메시지를 message 배열에 추가합니다.
    message.push("비밀번호는 8 ~ 12자리여야 합니다.");
  } else {
    // 비밀번호 길이가 조건에 맞으면, 성공 메시지를 message 배열에 추가합니다.
    message.push("비밀번호를 올바르게 입력했습니다.");
  }

  // 최종 결과가 담긴 message 배열을 콘솔에 출력합니다.
  console.log(message);
  // message 배열을 함수 호출 위치에 반환(return)합니다.
  return message;
}

// validate 함수를 여러 다른 인자로 호출하여 유효성 검사를 테스트합니다.

// Case 1: 이메일, 비밀번호 모두 유효
validate("test@email.com", "12345678");
// Case 2: 이메일은 유효하지 않고, 비밀번호는 유효
validate("testemail.com", "abcdefgh");
// Case 3: 이메일은 유효하고, 비밀번호는 유효하지 않음 (너무 김)
validate("testemail@email.com", "01234567890123456789");
// Case 4: 이메일, 비밀번호 모두 유효하지 않음
validate("testemail.com", "abcd");
