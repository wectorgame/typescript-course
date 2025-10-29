const testObj: Test2 = {
  hello: 'world',
}

function testOk(status: 'ok' | 'not ok' | 'backend not ok') {
  if (status === 'ok') {
    return 200
  } else if (status === 'not ok') {
    return 400
  } else if (status === 'backend not ok') {
    return 500
  }
  assertExastiveness(status)
}
