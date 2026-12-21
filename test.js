var mn = require('./');
var test = require('tape');

test('myanmar numeral test', function (t) {
  t.plan(6);

  t.equal(mn(0), '၀');
  t.equal(mn('0'), '၀');
  t.equal(mn('007'), '၀၀၇');
  t.equal(mn(1), '၁');
  t.equal(mn(2), '၂');
  t.equal(mn(1234567890), '၁၂၃၄၅၆၇၈၉၀')

});
